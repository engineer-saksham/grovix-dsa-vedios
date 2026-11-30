import numpy as np
import soundfile as sf
import subprocess
import os

def mix_final_audio():
    print("=== Mixing Final Audio with User's Uploaded Vandami & Low-Pitch BGM ===", flush=True)
    voice_path = os.path.abspath("out/voice_with_vandami.wav")
    bgm_path = os.path.abspath("public/audio/devotional_bgm_master.wav")
    out_master_audio = os.path.abspath("out/master_devotional_soundtrack_vandami.wav")
    ffmpeg = os.path.abspath("node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe")
    
    sr = 44100
    total_sec = 95.0
    total_samples = int(total_sec * sr)
    
    # 1. Load voice
    v_data, v_sr = sf.read(voice_path)
    if v_sr != sr:
        tmp_v = "out/tmp_v_resampled.wav"
        subprocess.run([ffmpeg, "-y", "-i", voice_path, "-ar", str(sr), "-ac", "1", tmp_v], check=True)
        v_data, _ = sf.read(tmp_v)
    if len(v_data.shape) > 1:
        v_data = np.mean(v_data, axis=1)
        
    # 2. Load BGM
    b_data, b_sr = sf.read(bgm_path)
    if b_sr != sr:
        tmp_b = "out/tmp_b_resampled.wav"
        subprocess.run([ffmpeg, "-y", "-i", bgm_path, "-ar", str(sr), "-ac", "1", tmp_b], check=True)
        b_data, _ = sf.read(tmp_b)
    if len(b_data.shape) > 1:
        b_data = np.mean(b_data, axis=1)
        
    # Voice track with 5.5s delay
    delay_samples = int(5.5 * sr)
    v_track = np.zeros(total_samples)
    v_len = min(len(v_data), total_samples - delay_samples)
    v_track[delay_samples : delay_samples + v_len] = v_data[:v_len]
    
    # BGM volume envelope (total 95s)
    t = np.linspace(0, total_sec, total_samples, endpoint=False)
    bgm_env = np.zeros(total_samples)
    
    for i, ti in enumerate(t):
        if ti < 4.8:
            bgm_env[i] = 0.35 # gentle opening
        elif ti < 6.0:
            p = (ti - 4.8) / 1.2
            bgm_env[i] = 0.35 * (1.0 - p) + 0.08 * p
        elif ti < 51.5:
            bgm_env[i] = 0.08 # very soft under voice
        elif ti < 54.0:
            p = (ti - 51.5) / 2.5
            bgm_env[i] = 0.08 * (1.0 - p) + 0.16 * p
        elif ti < 73.0:
            bgm_env[i] = 0.14
        elif ti < 76.0:
            p = (ti - 73.0) / 3.0
            bgm_env[i] = 0.14 * (1.0 - p) + 0.18 * p
        elif ti < 85.0:
            bgm_env[i] = 0.18
        elif ti < 87.0:
            # Swell for Mathena Vandami finale
            p = (ti - 85.0) / 2.0
            bgm_env[i] = 0.18 * (1.0 - p) + 0.28 * p
        elif ti < 92.5:
            bgm_env[i] = 0.28
        else:
            # Fade out
            p = (ti - 92.5) / 2.5
            bgm_env[i] = max(0.0, 0.28 * (1.0 - p))
            
    b_len = min(len(b_data), total_samples)
    bgm_processed = np.zeros(total_samples)
    bgm_processed[:b_len] = b_data[:b_len] * bgm_env[:b_len]
    if b_len < total_samples:
        rem = total_samples - b_len
        bgm_processed[b_len:] = b_data[:rem] * bgm_env[b_len:]
        
    left_ch = v_track * 1.10 + bgm_processed * 0.95
    right_ch = v_track * 1.10 + bgm_processed * 1.05
    
    stereo_mix = np.vstack([left_ch, right_ch]).T
    peak = np.max(np.abs(stereo_mix))
    if peak > 0.98:
        stereo_mix = (stereo_mix / peak) * 0.98
        
    sf.write(out_master_audio, stereo_mix, sr, subtype='PCM_16')
    print(f"Master Vandami soundtrack saved: {out_master_audio}, duration: {total_sec}s", flush=True)

if __name__ == '__main__':
    mix_final_audio()
