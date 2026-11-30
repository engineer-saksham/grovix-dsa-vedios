import os
import subprocess
import json
import shutil
import imageio_ffmpeg

FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
FFPROBE = r"node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe"

video_in = "grovix_caching_reel.mp4"
music_in = "public/tech-bgm.wav"
output_final = "grovix_caching_reel_final.mp4"

scenes = [
    {"id": "scene1", "name": "Hook", "start": 0.0, "slot": 3.5, "delay_ms": 0},
    {"id": "scene2", "name": "Problem", "start": 3.5, "slot": 6.5, "delay_ms": 3500},
    {"id": "scene3", "name": "Cache", "start": 10.0, "slot": 6.0, "delay_ms": 10000},
    {"id": "scene4", "name": "Cache hit", "start": 16.0, "slot": 5.5, "delay_ms": 16000},
    {"id": "scene5", "name": "Cache miss", "start": 21.5, "slot": 6.0, "delay_ms": 21500},
    {"id": "scene6", "name": "TTL", "start": 27.5, "slot": 6.5, "delay_ms": 27500},
    {"id": "scene7", "name": "CTA", "start": 34.0, "slot": 5.0, "delay_ms": 34000},
]

print("=== STEP 1: PROBING CLIP DURATIONS ===")
table_rows = []
for sc in scenes:
    wav_file = f"{sc['id']}.wav"
    cmd = [FFPROBE, "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", wav_file]
    res = subprocess.run(cmd, capture_output=True, text=True)
    dur = float(res.stdout.strip())
    sc["dur"] = dur
    fits = "YES" if dur <= sc["slot"] else "NO"
    diff = dur - sc["slot"]
    sc["fits"] = fits
    table_rows.append((sc["id"], sc["name"], sc["start"], dur, sc["slot"], fits, diff))
    print(f"| {sc['id']:<6} | {sc['name']:<10} | Start: {sc['start']:4.1f}s | Dur: {dur:5.2f}s | Slot: {sc['slot']:4.1f}s | Fits: {fits:<3} | Over: {diff:+5.2f}s |")

print("\n=== STEP 3: APPLYING VOICE CLEANUP TO EACH CLIP ===")
os.makedirs("audio_cleaned", exist_ok=True)
cleaned_clips = []
for sc in scenes:
    in_wav = f"{sc['id']}.wav"
    out_clean = f"audio_cleaned/{sc['id']}_clean.wav"
    fade_out_start = max(0.0, sc["dur"] - 0.05)
    filter_chain = (
        f"highpass=f=80,"
        f"afftdn=nf=-25,"
        f"loudnorm=I=-16:TP=-1.5:LRA=11,"
        f"afade=t=in:st=0:d=0.05,"
        f"afade=t=out:st={fade_out_start:.3f}:d=0.05"
    )
    cmd = [FFMPEG, "-y", "-i", in_wav, "-af", filter_chain, "-ar", "48000", "-ac", "2", out_clean]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        print("Error cleaning", in_wav, r.stderr[:200])
    cleaned_clips.append(out_clean)
    print(f"Cleaned: {out_clean}")

print("\n=== STEP 4: ADELAY TIMING & AMIX VOICE TRACK ===")
adelay_inputs = []
filter_parts = []
for i, sc in enumerate(scenes):
    adelay_inputs.extend(["-i", f"audio_cleaned/{sc['id']}_clean.wav"])
    delay = sc["delay_ms"]
    filter_parts.append(f"[{i}:a]adelay={delay}|{delay}[a{i}];")

mix_sources = "".join([f"[a{i}]" for i in range(len(scenes))])
filter_complex = "".join(filter_parts) + f"{mix_sources}amix=inputs=7:normalize=0[voice_out]"

voice_master = "audio_cleaned/voice_master_track.wav"
cmd = [FFMPEG, "-y"] + adelay_inputs + [
    "-filter_complex", filter_complex,
    "-map", "[voice_out]",
    "-t", "39.0",
    "-ar", "48000",
    "-ac", "2",
    voice_master
]
r = subprocess.run(cmd, capture_output=True, text=True)
if r.returncode != 0:
    print("Error in Step 4 amix:", r.stderr[:300])
else:
    print("Created unified voice track:", voice_master)

print("\n=== STEP 5 & 6: MUSIC DUCKING & LOUDNORM -14 LUFS ===")
ducked_mix = "audio_cleaned/final_audio_mix.wav"

music_complex = (
    "[1:a]aloop=loop=-1:size=2e+09,atrim=0:39,volume=-26dB,afade=t=out:st=37:d=2[bgm];"
    "[bgm][0:a]sidechaincompress=threshold=0.03:ratio=4:attack=20:release=300[ducked_bgm];"
    "[0:a][ducked_bgm]amix=inputs=2:normalize=0[full_mix];"
    "[full_mix]loudnorm=I=-14:TP=-1.5:LRA=11[norm_out]"
)

cmd = [
    FFMPEG, "-y",
    "-i", voice_master,
    "-i", music_in,
    "-filter_complex", music_complex,
    "-map", "[norm_out]",
    "-t", "39.0",
    "-ar", "48000",
    "-ac", "2",
    ducked_mix
]
r = subprocess.run(cmd, capture_output=True, text=True)
if r.returncode != 0:
    print("Error in Step 5 music ducking:", r.stderr[:300])
else:
    print("Created normalized ducked mix:", ducked_mix)

print("\n=== STEP 7: MERGE WITH VIDEO (-c:v copy) ===")
merge_cmd = [
    FFMPEG, "-y",
    "-i", video_in,
    "-i", ducked_mix,
    "-c:v", "copy",
    "-c:a", "aac",
    "-b:a", "192k",
    "-ar", "48000",
    "-ac", "2",
    "-t", "39.0",
    "-movflags", "+faststart",
    output_final
]
r = subprocess.run(merge_cmd, capture_output=True, text=True)
if r.returncode != 0:
    print("Error in Step 7 merge:", r.stderr[:300])
else:
    print("Created final video:", output_final)

# Copy to Downloads and Desktop
shutil.copyfile(output_final, r"C:\Users\saksh\Downloads\grovix_caching_reel_final.mp4")
shutil.copyfile(output_final, r"C:\Users\saksh\Desktop\grovix_caching_reel_final.mp4")
print("Copied to Downloads and Desktop successfully!")

print("\n=== STEP 9: FINAL VERIFICATION ===")
probe_cmd = [
    FFPROBE, "-v", "error",
    "-show_entries", "stream=codec_type,codec_name,width,height,r_frame_rate,duration,bit_rate",
    "-of", "json", output_final
]
res = subprocess.run(probe_cmd, capture_output=True, text=True)
info = json.loads(res.stdout)
for st in info["streams"]:
    print(f"Stream: {st.get('codec_type')} - {st.get('codec_name')} - dur={st.get('duration')}s, res={st.get('width')}x{st.get('height')}")

ebur_cmd = [
    FFMPEG, "-i", output_final,
    "-af", "ebur128=framelog=verbose",
    "-f", "null", "-"
]
ebur_res = subprocess.run(ebur_cmd, capture_output=True, text=True)
for l in ebur_res.stderr.splitlines()[-15:]:
    if any(k in l for k in ["I:", "Threshold:", "LRA:", "Peak:"]):
        print(" ", l.strip())

size_mb = os.path.getsize(output_final) / (1024 * 1024)
print(f"Final file size: {size_mb:.2f} MB")
