import asyncio
import os
import subprocess
import edge_tts

# Script and Slots
scenes = [
    {
        "id": "scene1",
        "name": "Hook",
        "start": 0.0,
        "slot": 3.5,
        "text": "Instagram sirf ek second mein load kaise hota hai? Answer hai... caching.",
        "rate": "+10%"
    },
    {
        "id": "scene2",
        "name": "Problem",
        "start": 3.5,
        "slot": 6.5,
        "text": "Normally har request database tak jaati hai. Wo slow hai, aath sau millisecond. Ek crore users matlab ek crore hits. Database crash.",
        "rate": "+12%"
    },
    {
        "id": "scene3",
        "name": "Cache",
        "start": 10.0,
        "slot": 6.0,
        "text": "Solution? Cache. Matlab RAM mein wo data rakh lo jo baar-baar maanga jaata hai. Database aath sau millisecond, cache sirf do.",
        "rate": "+10%"
    },
    {
        "id": "scene4",
        "name": "Cache hit",
        "start": 16.0,
        "slot": 5.5,
        "text": "Ye hai cache hit. User ne maanga, cache mein mila, seedha wapas. Sirf do millisecond. Database tak gaye hi nahi.",
        "rate": "+10%"
    },
    {
        "id": "scene5",
        "name": "Cache miss",
        "start": 21.5,
        "slot": 6.0,
        "text": "Cache mein nahi mila? Cache miss. Database se laao, cache mein save karo. Agli baar? Seedha hit.",
        "rate": "+10%"
    },
    {
        "id": "scene6",
        "name": "TTL",
        "start": 27.5,
        "slot": 6.5,
        "text": "Par price badal gayi toh? Cache mein purana data padha rahega. Isliye TTL, ek expiry timer. Time khatam, data refresh.",
        "rate": "+12%"
    },
    {
        "id": "scene7",
        "name": "CTA",
        "start": 34.0,
        "slot": 5.0,
        "text": "Cache se speed, TTL se freshness. Follow karo grovix dot tech, aur interview wale dost ko bhejo.",
        "rate": "+8%"
    }
]

VOICE = "hi-IN-MadhurNeural"
FFPROBE = r"node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe"
FFMPEG = r"node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe"

os.makedirs("audio_caching", exist_ok=True)

async def generate():
    for sc in scenes:
        out_mp3 = f"audio_caching/{sc['id']}_raw.mp3"
        out_wav = f"{sc['id']}.wav"
        communicate = edge_tts.Communicate(sc["text"], VOICE, rate=sc["rate"])
        await communicate.save(out_mp3)
        # Convert to 48kHz wav
        cmd = [FFMPEG, "-y", "-i", out_mp3, "-ar", "48000", "-ac", "2", out_wav]
        subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        
        # probe duration
        probe_cmd = [FFPROBE, "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", out_wav]
        res = subprocess.run(probe_cmd, capture_output=True, text=True)
        dur = float(res.stdout.strip())
        fits = "yes" if dur <= sc["slot"] else "no"
        diff = dur - sc["slot"]
        print(f"{sc['id']} ({sc['name']}): start={sc['start']}s, dur={dur:.2f}s, slot={sc['slot']}s, fits={fits} (diff={diff:+.2f}s)")

if __name__ == "__main__":
    asyncio.run(generate())
