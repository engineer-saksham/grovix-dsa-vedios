import os
import subprocess
import json
import speech_recognition as sr

ffmpeg_bin = os.path.abspath("node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe")
src_mp3 = r"C:\Users\saksh\.gemini\antigravity\brain\05e0d1aa-a6c1-4cae-b5f5-774ae5147bf0\.user_uploaded\uploaded_media_1795426558710.mp3"

r = sr.Recognizer()

# Test the first 60 seconds in 10-second segments
print("Transcribing first few segments to identify content...")
for start in range(0, 300, 15):
    chunk_wav = f"public/dijkstra/chunk_{start}.wav"
    cmd = [
        ffmpeg_bin, "-y",
        "-ss", str(start),
        "-t", "15",
        "-i", src_mp3,
        "-ac", "1",
        "-ar", "16000",
        chunk_wav
    ]
    subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    
    with sr.AudioFile(chunk_wav) as source:
        audio_data = r.record(source)
        text = ""
        try:
            # Try English-India or Hindi
            try:
                text = r.recognize_google(audio_data, language="hi-IN")
            except:
                text = r.recognize_google(audio_data, language="en-IN")
        except Exception as e:
            text = f"[Unrecognized: {e}]"
            
    print(f"[{start:03d}s - {start+15:03d}s]: {text}")
    try:
        os.remove(chunk_wav)
    except:
        pass

