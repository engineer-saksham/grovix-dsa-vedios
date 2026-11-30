import speech_recognition as sr
import os

r = sr.Recognizer()
checkPoints = [0, 10, 20, 30, 40, 50, 58]

for cp in checkPoints:
    fpath = f"out/audio_test_{cp}.wav"
    if os.path.exists(fpath):
        with sr.AudioFile(fpath) as source:
            audio = r.record(source)
            try:
                text = r.recognize_google(audio, language="hi-IN")
                print(f"[{cp}s]: {text}")
            except Exception as e:
                print(f"[{cp}s]: (error/unrecognized: {e})")
