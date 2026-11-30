import numpy as np
import soundfile as sf
import os
import subprocess

def create_master_soundtrack():
    print("=== Creating Master Devotional Soundtrack with Softer Ambient Volume ===", flush=True)
    
    voice_path = os.path.abspath("C:/Users/saksh/.gemini/antigravity/brain/05e0d1aa-a6c1-4cae-b5f5-774ae5147bf0/.user_uploaded/uploaded_media_1795517657526.mp3")
    bgm_path = os.path.abspath("public/audio/devotional_bgm_master.wav")
    out_master_audio = os.path.abspath("out/master_devotional_soundtrack.wav")
    
    sr = 44100
    
    # Load voice
    v_data, v_sr = sf.read(voice_path)
    if v_sr != sr:
        tmp_voice = "out/tmp_voice_44k.wav"
        subprocess.run(f'ffmpeg -y -i "{voice_path}" -ar {sr} -ac 1 "{tmp_voice}"', shell=True)
        v_data, _ = sf.read(tmp_voice)
    if len(v_data.shape) > 1:
        v_data = np.mean(v_data, axis=1)
        
    # Load BGM
    b_data, b_sr = sf.read(bgm_path)
    if b_sr != sr:
        tmp_bgm = "out/tmp_bgm_44k.wav"
        subprocess.run(f'ffmpeg -y -i "{bgm_path}" -ar {sr} -ac 1 "{tmp_bgm}"', shell=True)
        b_data, _ = sf.read(tmp_bgm)
    if len(b_data.shape) > 1:
        b_data = np.mean(b_data, axis=1)
        
    total_sec = 86.5
    total_samples = int(total_sec * sr)
    
    # Voice track with 5.5s delay
    delay_samples = int(5.5 * sr)
    v_track = np.zeros(total_samples)
    v_len = min(len(v_data), total_samples - delay_samples)
    v_track[delay_samples : delay_samples + v_len] = v_data[:v_len]
    
    # Gentle, soft BGM volume envelope (User requested: "awaj thodi jyada loud hai usko slow/soft kar de")
    t = np.linspace(0, total_sec, total_samples, endpoint=False)
    bgm_env = np.zeros(total_samples)
    
    for i, ti in enumerate(t):
        if ti < 4.8:
            # Opening arrival: Gentle, warm presence (0.35 instead of 0.85)
            bgm_env[i] = 0.35
        elif ti < 6.0:
            # Smooth dip as speech starts
            p = (ti - 4.8) / 1.2
            bgm_env[i] = 0.35 * (1.0 - p) + 0.08 * p
        elif ti < 51.5:
            # Very soft, respectful ambient bed (0.08) - gives Dada ji's voice 100% crystal clarity!
            bgm_env[i] = 0.08
        elif ti < 54.0:
            # Subtle warmth during blessing
            p = (ti - 51.5) / 2.5
            bgm_env[i] = 0.08 * (1.0 - p) + 0.16 * p
        elif ti < 73.0:
            bgm_env[i] = 0.14
        elif ti < 76.0:
            p = (ti - 73.0) / 3.0
            bgm_env[i] = 0.14 * (1.0 - p) + 0.22 * p
        elif ti < 84.5:
            bgm_env[i] = 0.22
        else:
            p = (ti - 84.5) / 2.0
            bgm_env[i] = max(0.0, 0.22 * (1.0 - p))
            
    b_len = min(len(b_data), total_samples)
    bgm_processed = np.zeros(total_samples)
    bgm_processed[:b_len] = b_data[:b_len] * bgm_env[:b_len]
    
    # Stereo mix
    left_ch = v_track * 1.10 + bgm_processed * 0.95
    right_ch = v_track * 1.10 + bgm_processed * 1.05
    
    stereo_mix = np.vstack([left_ch, right_ch]).T
    peak = np.max(np.abs(stereo_mix))
    if peak > 0.98:
        stereo_mix = (stereo_mix / peak) * 0.98
        
    sf.write(out_master_audio, stereo_mix, sr, subtype='PCM_16')
    print(f"Master soundtrack saved: {out_master_audio}, duration: {total_sec}s", flush=True)

if __name__ == '__main__':
    create_master_soundtrack()
