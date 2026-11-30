import speech_recognition as sr
import os
import subprocess

ffmpeg = "node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe"

# Transcribe in 10-second segments from 0 to 64
for start in range(0, 64, 8):
    chunk_file = f"out/chunk_{start}.wav"
    cmd = f'"{ffmpeg}" -y -ss {start} -t 8 -i public/audio/deeksha_narration.aac "{chunk_file}"'
    subprocess.run(cmd, shell=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    
    r = sr.Recognizer()
    if os.path.exists(chunk_file):
        with sr.AudioFile(chunk_file) as src:
            audio = r.record(src)
            try:
                txt = r.recognize_google(audio, language="hi-IN")
                print(f"[{start}s - {start+8}s]: {txt}")
            except Exception as e:
                print(f"[{start}s - {start+8}s]: (none / {e})")
