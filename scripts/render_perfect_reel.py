import subprocess
import shutil
import os
import json

FFMPEG = r"C:\Users\saksh\AppData\Local\Python\pythoncore-3.14-64\Lib\site-packages\imageio_ffmpeg\binaries\ffmpeg-win-x86_64-v9.0.2.exe"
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

print("=== 1. ASSEMBLING TIME-ALIGNED VOICE TRACK ===")
adelay_inputs = []
filter_parts = []
for i, sc in enumerate(scenes):
    adelay_inputs.extend(["-i", f"{sc['id']}.wav"])
    delay = sc["delay_ms"]
    filter_parts.append(f"[{i}:a]adelay={delay}|{delay}[a{i}];")

mix_sources = "".join([f"[a{i}]" for i in range(len(scenes))])
filter_complex = "".join(filter_parts) + f"{mix_sources}amix=inputs=7:normalize=0[voice_out]"

voice_master = "audio_v3/voice_master_aligned.wav"
cmd_voice = [FFMPEG, "-y"] + adelay_inputs + [
    "-filter_complex", filter_complex,
    "-map", "[voice_out]",
    "-ar", "48000",
    "-ac", "2",
    voice_master
]
subprocess.run(cmd_voice, check=True)
print("Aligned voice track generated successfully!")

print("\n=== 2. DUCKING BACKGROUND MUSIC & -14 LUFS MASTERING (EXACTLY 39.0s) ===")
final_audio = "audio_v3/master_soundtrack_final.wav"

# Ensure music runs full 39.0s with duration=longest in amix, and then atrim=0:39.0
music_complex = (
    "[1:a]aloop=loop=-1:size=2e+09,atrim=0:39.0,volume=-25dB,afade=t=out:st=36.8:d=2.2[bgm];"
    "[bgm][0:a]sidechaincompress=threshold=0.035:ratio=4.5:attack=15:release=250[ducked_bgm];"
    "[0:a][ducked_bgm]amix=inputs=2:normalize=0:duration=longest[full_mix];"
    "[full_mix]atrim=0:39.0,apad=whole_dur=39.0,loudnorm=I=-14:TP=-1.5:LRA=8[norm_out]"
)

cmd_master = [
    FFMPEG, "-y",
    "-i", voice_master,
    "-i", music_in,
    "-filter_complex", music_complex,
    "-map", "[norm_out]",
    "-t", "39.0",
    "-ar", "48000",
    "-ac", "2",
    final_audio
]
subprocess.run(cmd_master, check=True)
print("Master soundtrack generated with dynamic ducking & -14 LUFS!")

print("\n=== 3. MERGING WITH VIDEO (-c:v copy) ===")
merge_cmd = [
    FFMPEG, "-y",
    "-i", video_in,
    "-i", final_audio,
    "-c:v", "copy",
    "-c:a", "aac",
    "-b:a", "192k",
    "-ar", "48000",
    "-ac", "2",
    "-t", "39.0",
    "-movflags", "+faststart",
    output_final
]
subprocess.run(merge_cmd, check=True)
print("Final video rendered:", output_final)

# Copy to Downloads and Desktop
shutil.copyfile(output_final, r"C:\Users\saksh\Downloads\grovix_caching_reel_final.mp4")
shutil.copyfile(output_final, r"C:\Users\saksh\Desktop\grovix_caching_reel_final.mp4")
print("Copied to Downloads and Desktop!")

print("\n=== 4. VERIFICATION ===")
probe_cmd = [
    FFPROBE, "-v", "error",
    "-show_entries", "stream=codec_type,codec_name,width,height,r_frame_rate,duration",
    "-of", "json", output_final
]
res = subprocess.run(probe_cmd, capture_output=True, text=True)
info = json.loads(res.stdout)
for st in info["streams"]:
    print(f"Stream: {st.get('codec_type')} - {st.get('codec_name')} - dur={st.get('duration')}s, res={st.get('width')}x{st.get('height')}")

ebur_cmd = [
    FFMPEG, "-i", output_final,
    "-af", "ebur128=peak=true",
    "-f", "null", "-"
]
ebur_res = subprocess.run(ebur_cmd, capture_output=True, text=True)
for l in ebur_res.stderr.splitlines()[-15:]:
    if any(k in l for k in ["I:", "Threshold:", "LRA:", "Peak:"]):
        print(" ", l.strip())

size_mb = os.path.getsize(output_final) / (1024 * 1024)
print(f"Final file size: {size_mb:.2f} MB")
