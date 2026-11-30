import asyncio
import edge_tts
import subprocess

FFMPEG = r"C:\Users\saksh\AppData\Local\Python\pythoncore-3.14-64\Lib\site-packages\imageio_ffmpeg\binaries\ffmpeg-win-x86_64-v9.0.2.exe"

test_text = "Instagram sirf ek second mein kaise load hota hai? Answer hai caching!"

async def test_voices():
    voices = ["hi-IN-MadhurNeural", "en-IN-PrabhatNeural", "en-IN-NeerjaExpressiveNeural"]
    for v in voices:
        out = f"audio_v2/test_{v}.mp3"
        comm = edge_tts.Communicate(test_text, v, rate="+15%")
        await comm.save(out)
        
        # probe duration
        cmd = [FFMPEG, "-i", out]
        res = subprocess.run(cmd, stderr=subprocess.PIPE, text=True)
        dur = 0.0
        for line in res.stderr.splitlines():
            if "Duration:" in line:
                part = line.split("Duration:")[1].split(",")[0].strip()
                h, m, s = part.split(":")
                dur = float(h)*3600 + float(m)*60 + float(s)
                break
        print(f"Voice {v}: duration = {dur:.2f}s")

if __name__ == "__main__":
    asyncio.run(test_voices())
