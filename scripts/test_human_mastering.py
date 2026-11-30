import asyncio
import edge_tts
import subprocess
import os

FFMPEG = r"C:\Users\saksh\AppData\Local\Python\pythoncore-3.14-64\Lib\site-packages\imageio_ffmpeg\binaries\ffmpeg-win-x86_64-v9.0.2.exe"

# Script tailored to fit exact visual slots with zero spillover
dialogues = [
    {
        "id": "scene1",
        "name": "Hook",
        "slot": 3.5,
        "text": "Instagram sirf ek second mein kaise load hota hai? Answer hai... caching!",
        "rate": "+12%",
        "pitch": "+0Hz"
    },
    {
        "id": "scene2",
        "name": "Problem",
        "slot": 6.5,
        "text": "Normally har request database tak jaati hai. Wo slow hai, aath sau millisecond! Ek crore users matlab database crash!",
        "rate": "+14%",
        "pitch": "+0Hz"
    },
    {
        "id": "scene3",
        "name": "Cache",
        "slot": 6.0,
        "text": "Solution? Cache! RAM mein wo data rakh lo jo baar-baar chahiye. Database aath sau millisecond, cache sirf do millisecond!",
        "rate": "+14%",
        "pitch": "+0Hz"
    },
    {
        "id": "scene4",
        "name": "Cache hit",
        "slot": 5.5,
        "text": "Ye hai cache hit! User ne maanga, cache mein mila, seedha wapas. Database tak gaye hi nahi!",
        "rate": "+12%",
        "pitch": "+0Hz"
    },
    {
        "id": "scene5",
        "name": "Cache miss",
        "slot": 6.0,
        "text": "Cache mein nahi mila? Toh cache miss! Database se laao, cache mein save karo. Agli baar direct hit!",
        "rate": "+12%",
        "pitch": "+0Hz"
    },
    {
        "id": "scene6",
        "name": "TTL",
        "slot": 6.5,
        "text": "Par data change hua toh? Isliye aata hai TTL—expiry timer! Time khatam, data automatically refresh!",
        "rate": "+14%",
        "pitch": "+0Hz"
    },
    {
        "id": "scene7",
        "name": "CTA",
        "slot": 5.0,
        "text": "Cache se speed, TTL se freshness! Follow karo Grovix Tech, aur doston ko share karo!",
        "rate": "+10%",
        "pitch": "+0Hz"
    }
]

os.makedirs("audio_v2", exist_ok=True)

async def test_gen():
    for d in dialogues:
        raw_mp3 = f"audio_v2/{d['id']}_raw.mp3"
        comm = edge_tts.Communicate(d["text"], "hi-IN-MadhurNeural", rate=d["rate"], pitch=d["pitch"])
        await comm.save(raw_mp3)
        
        # Probe raw duration
        cmd = [FFMPEG, "-i", raw_mp3]
        res = subprocess.run(cmd, stderr=subprocess.PIPE, text=True)
        dur = 0.0
        for line in res.stderr.splitlines():
            if "Duration:" in line:
                part = line.split("Duration:")[1].split(",")[0].strip()
                h, m, s = part.split(":")
                dur = float(h)*3600 + float(m)*60 + float(s)
                break
        
        fits = "YES" if dur <= d["slot"] else "NO"
        diff = dur - d["slot"]
        print(f"{d['id']} ({d['name']}): slot={d['slot']}s, dur={dur:.2f}s, fits={fits} ({diff:+.2f}s)")

if __name__ == "__main__":
    asyncio.run(test_gen())
