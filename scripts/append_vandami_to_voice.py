import numpy as np
import soundfile as sf
import subprocess
import os

def append_vandami():
    print("=== Appending User's Uploaded 'मथेण वन्दामि' to Voiceover ===", flush=True)
    voice_path = os.path.abspath("C:/Users/saksh/.gemini/antigravity/brain/05e0d1aa-a6c1-4cae-b5f5-774ae5147bf0/.user_uploaded/uploaded_media_1795517657526.mp3")
    user_vandami_path = os.path.abspath("C:/Users/saksh/.gemini/antigravity/brain/05e0d1aa-a6c1-4cae-b5f5-774ae5147bf0/.user_uploaded/uploaded_media_1795793208502.mp3")
    out_combined_voice = os.path.abspath("out/voice_with_vandami.wav")
    ffmpeg = os.path.abspath("node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe")
    
    sr = 44100
    os.makedirs("out", exist_ok=True)
    
    # 1. Load original voice
    tmp1 = os.path.abspath("out/tmp_v1.wav")
    subprocess.run([ffmpeg, "-y", "-i", voice_path, "-ar", str(sr), "-ac", "1", tmp1], check=True)
    v1, _ = sf.read(tmp1)
    
    # 2. Load user's uploaded vandami voice
    tmp2 = os.path.abspath("out/uploaded_vandami.wav")
    subprocess.run([ffmpeg, "-y", "-i", user_vandami_path, "-ar", str(sr), "-ac", "1", tmp2], check=True)
    v2, _ = sf.read(tmp2)
    
    # 0.6s pause between "...आशीर्वाद देता रहेगा" and "मथेण वन्दामि"
    pause_samples = int(0.6 * sr)
    pause = np.zeros(pause_samples)
    
    # Combine
    combined = np.concatenate([v1, pause, v2])
    sf.write(out_combined_voice, combined, sr, subtype='PCM_16')
    print(f"Combined voice saved at: {out_combined_voice}, total duration: {len(combined)/sr:.3f}s (v1: {len(v1)/sr:.2f}s, v2: {len(v2)/sr:.2f}s)", flush=True)

if __name__ == '__main__':
    append_vandami()
