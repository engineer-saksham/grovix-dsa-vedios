import asyncio
import edge_tts
import subprocess
import os

FFMPEG = r"C:\Users\saksh\AppData\Local\Python\pythoncore-3.14-64\Lib\site-packages\imageio_ffmpeg\binaries\ffmpeg-win-x86_64-v9.0.2.exe"
FFPROBE = r"node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe"

# Script written for energetic human educator delivery
scenes = [
    {
        "id": "scene1",
        "name": "Hook",
        "start": 0.0,
        "slot": 3.5,
        "text": "Instagram sirf ek second mein kaise load hota hai? Answer hai caching!",
        "tempo": 1.25,
    },
    {
        "id": "scene2",
        "name": "Problem",
        "start": 3.5,
        "slot": 6.5,
        "text": "Normally request database tak jaati hai jo bahut slow hai, 800 millisecond! Ek crore users matlab database crash!",
        "tempo": 1.35,
    },
    {
        "id": "scene3",
        "name": "Cache",
        "start": 10.0,
        "slot": 6.0,
        "text": "Solution? Cache! RAM mein wo data rakh lo jo baar-baar chahiye. Database 800 millisecond, cache sirf 2 millisecond!",
        "tempo": 1.35,
    },
    {
        "id": "scene4",
        "name": "Cache hit",
        "start": 16.0,
        "slot": 5.5,
        "text": "Ye hai cache hit! User ne maanga, cache mein mila, seedha wapas 2 millisecond mein. Database tak gaye hi nahi!",
        "tempo": 1.30,
    },
    {
        "id": "scene5",
        "name": "Cache miss",
        "start": 21.5,
        "slot": 6.0,
        "text": "Cache mein nahi mila? Toh cache miss! Database se laao, cache mein store karo, agli baar seedha hit!",
        "tempo": 1.30,
    },
    {
        "id": "scene6",
        "name": "TTL",
        "start": 27.5,
        "slot": 6.5,
        "text": "Par data badal gaya toh? Isliye aata hai TTL—expiry timer! Time khatam, data automatically refresh!",
        "tempo": 1.32,
    },
    {
        "id": "scene7",
        "name": "CTA",
        "start": 34.0,
        "slot": 5.0,
        "text": "Cache se speed, TTL se freshness! Follow karo Grovix Tech, aur tech doston ko zaroor bhejo!",
        "tempo": 1.25,
    }
]

os.makedirs("audio_v3", exist_ok=True)

async def build_studio_clips():
    results = []
    for sc in scenes:
        raw_mp3 = f"audio_v3/{sc['id']}_raw.mp3"
        tight_wav = f"audio_v3/{sc['id']}_tight.wav"
        studio_wav = f"{sc['id']}.wav"
        
        # 1. Synthesize with natural energetic delivery
        comm = edge_tts.Communicate(sc["text"], "hi-IN-MadhurNeural", rate="+15%", pitch="+0Hz")
        await comm.save(raw_mp3)
        
        # 2. Trim silence & tempo to fit slot with breathing margin
        tempo_filter = (
            f"silenceremove=start_periods=1:start_duration=0.01:start_threshold=-40dB:stop_periods=-1:stop_duration=0.1:stop_threshold=-38dB,"
            f"atempo={sc['tempo']}"
        )
        cmd_tight = [FFMPEG, "-y", "-i", raw_mp3, "-af", tempo_filter, "-ar", "48000", "-ac", "2", tight_wav]
        subprocess.run(cmd_tight, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        
        # Measure duration
        probe = subprocess.run([FFPROBE, "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", tight_wav], capture_output=True, text=True)
        dur = float(probe.stdout.strip())
        
        # 3. Apply Professional Studio Vocal Chain (Shure SM7B broadcast sound)
        # - Highpass 80Hz
        # - Warmth EQ: +3dB at 160Hz
        # - Presence EQ: +2.5dB at 3500Hz
        # - Air EQ: +2dB at 10000Hz
        # - Broadcast Compander (adds punch & human vocal richness)
        # - Gentle noise suppression
        # - 40ms micro fade in/out
        fade_out_st = max(0.0, dur - 0.04)
        studio_chain = (
            f"highpass=f=80,"
            f"equalizer=f=160:width_type=o:width=1.5:g=3.0,"
            f"equalizer=f=3500:width_type=o:width=1.5:g=2.5,"
            f"equalizer=f=10000:width_type=o:width=2.0:g=2.0,"
            f"compand=attacks=0.02:decays=0.15:points=-80/-80|-32/-20|-12/-6|0/-2:soft-knee=6,"
            f"afade=t=in:st=0:d=0.04,"
            f"afade=t=out:st={fade_out_st:.3f}:d=0.04,"
            f"loudnorm=I=-16:TP=-1.5:LRA=9"
        )
        cmd_studio = [FFMPEG, "-y", "-i", tight_wav, "-af", studio_chain, "-ar", "48000", "-ac", "2", studio_wav]
        subprocess.run(cmd_studio, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        
        # Final duration probe
        probe_final = subprocess.run([FFPROBE, "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", studio_wav], capture_output=True, text=True)
        final_dur = float(probe_final.stdout.strip())
        
        fits = "YES" if final_dur <= sc["slot"] else "NO"
        diff = final_dur - sc["slot"]
        margin = sc["slot"] - final_dur
        print(f"| {sc['id']:<6} | {sc['name']:<10} | Slot: {sc['slot']:4.1f}s | Dur: {final_dur:4.2f}s | Fits: {fits:<3} | Pause before next scene: {margin:4.2f}s |")
        results.append((sc['id'], sc['name'], sc['start'], final_dur, sc['slot'], fits))

if __name__ == "__main__":
    asyncio.run(build_studio_clips())
