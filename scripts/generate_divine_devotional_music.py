import numpy as np
import scipy.io.wavfile as wavfile
import os

def generate_devotional_bgm_mellow(duration_sec=88.0, sr=44100):
    print("=== Generating Low-Pitch Meditative Bass Bansuri & Tanpura Soundtrack ===", flush=True)
    n_samples = int(duration_sec * sr)
    t = np.linspace(0, duration_sec, n_samples, endpoint=False)
    
    # 1. Deep Resonant Bass Tanpura (D2 = 73.42 Hz, A2 = 110.0 Hz, D3 = 146.83 Hz)
    f_pa = 110.00   # Pa (Pancham)
    f_sa_hi = 146.83 # Sa' (Tara Sa)
    f_sa_low = 73.42 # Sa (Kharaj Sa)
    
    tanpura = np.zeros(n_samples)
    cycle_len = int(5.5 * sr)
    string_offsets = [0, int(1.35 * sr), int(2.70 * sr), int(4.05 * sr)]
    string_freqs = [f_pa, f_sa_hi, f_sa_hi, f_sa_low]
    
    for cycle_start in range(0, n_samples, cycle_len):
        for s_idx, (offset, freq) in enumerate(zip(string_offsets, string_freqs)):
            pluck_start = cycle_start + offset
            if pluck_start >= n_samples:
                continue
            pluck_dur = min(int(5.0 * sr), n_samples - pluck_start)
            t_pluck = np.linspace(0, pluck_dur / sr, pluck_dur)
            
            harmonics = [1.0, 0.65, 0.40, 0.25, 0.15, 0.08, 0.04]
            pluck_sig = np.zeros(pluck_dur)
            decay = np.exp(-t_pluck * 0.55) * (1.0 - np.exp(-t_pluck * 40.0))
            
            for h_idx, h_amp in enumerate(harmonics, start=1):
                freq_h = freq * h_idx + (np.sin(t_pluck * 1.5 + h_idx) * 0.15)
                phase = np.cumsum(2 * np.pi * freq_h / sr)
                pluck_sig += h_amp * np.sin(phase)
                
            tanpura[pluck_start : pluck_start + pluck_dur] += pluck_sig * decay * 0.14
            
    # 2. Deep Sacred Temple Gong / Singing Bowl Chimes (Warm & mellow)
    bell = np.zeros(n_samples)
    bell_times = [0.4, 3.0, 52.5, 75.0]
    bell_f0 = 369.99 # F#4 warm singing bowl fundamental
    bell_partials = [(1.0, 1.0, 3.5), (2.02, 0.35, 2.8), (3.45, 0.15, 2.0)]
    
    for bt in bell_times:
        b_start = int(bt * sr)
        if b_start >= n_samples: continue
        b_dur = min(int(6.0 * sr), n_samples - b_start)
        t_b = np.linspace(0, b_dur / sr, b_dur)
        b_sig = np.zeros(b_dur)
        for mult, p_amp, p_decay in bell_partials:
            b_sig += p_amp * np.sin(2 * np.pi * (bell_f0 * mult) * t_b) * np.exp(-t_b * p_decay)
        bell[b_start : b_start + b_dur] += b_sig * 0.16
        
    # 3. Low-Pitch Meditative Bass Bansuri Flute (Key of D3 - Raag Bhupali)
    bhupali_bass = {
        'Sa': 146.83, 'Re': 164.81, 'Ga': 185.00, 'Pa': 220.00, 'Dha': 246.94,
        'Sa2': 293.66, 'Re2': 329.63, 'Ga2': 369.99, 'Pa2': 440.00
    }
    
    flute_notes = [
        ('Pa', 0.8, 1.8, True),
        ('Dha', 2.6, 1.2, True),
        ('Sa2', 3.8, 1.8, False),
        
        ('Ga', 7.5, 3.0, True),
        ('Re', 10.5, 2.5, True),
        ('Sa', 13.0, 3.0, False),
        
        ('Dha', 17.0, 2.5, True),
        ('Pa', 19.5, 2.5, False),
        
        ('Sa', 22.2, 2.0, True),
        ('Re', 24.2, 2.2, False),
        
        ('Ga', 30.0, 3.0, True),
        ('Pa', 33.0, 2.8, True),
        ('Dha', 35.8, 3.2, False),
        
        ('Sa2', 41.0, 3.0, True),
        ('Dha', 44.0, 2.5, True),
        ('Pa', 46.5, 3.0, False),
        
        ('Pa', 52.0, 2.5, True),
        ('Dha', 54.5, 2.5, True),
        ('Sa2', 57.0, 4.0, True),
        ('Re2', 61.0, 3.5, True),
        ('Ga2', 64.5, 4.0, True),
        ('Re2', 68.5, 2.5, True),
        ('Sa2', 71.0, 3.0, False),
        
        ('Dha', 74.5, 3.0, True),
        ('Pa', 77.5, 3.5, True),
        ('Ga', 81.0, 3.5, True),
        ('Sa', 84.5, 3.5, False)
    ]
    
    flute = np.zeros(n_samples)
    for n_idx, (note, n_start, n_dur, glide) in enumerate(flute_notes):
        n_s = int(n_start * sr)
        n_len = int(n_dur * sr)
        if n_s >= n_samples: continue
        actual_len = min(n_len, n_samples - n_s)
        t_n = np.linspace(0, actual_len / sr, actual_len)
        
        base_f = bhupali_bass[note]
        vibrato = np.sin(2 * np.pi * 4.2 * t_n) * (0.8 * (1.0 - np.exp(-t_n * 2.0)))
        
        if glide and n_idx + 1 < len(flute_notes):
            next_f = bhupali_bass[flute_notes[n_idx + 1][0]]
            glide_curve = np.clip((t_n - (actual_len/sr - 0.5)) / 0.5, 0.0, 1.0)
            f_profile = base_f + (next_f - base_f) * glide_curve + vibrato
        else:
            f_profile = base_f + vibrato
            
        phase = np.cumsum(2 * np.pi * f_profile / sr)
        
        note_sig = (
            1.00 * np.sin(phase) +
            0.18 * np.sin(2 * phase) +
            0.06 * np.sin(3 * phase)
        )
        
        breath = np.random.normal(0, 0.008, actual_len)
        note_sig += breath
        
        attack = np.minimum(1.0, t_n / 0.35)
        release = np.minimum(1.0, (actual_len / sr - t_n) / 0.45)
        env = attack * release
        
        flute[n_s : n_s + actual_len] += note_sig * env * 0.18
        
    delay_samples = int(0.45 * sr)
    echo = np.zeros_like(tanpura)
    echo[delay_samples:] = (tanpura[:-delay_samples] + flute[:-delay_samples]) * 0.25
    
    total_bgm = tanpura + bell + flute + echo
    
    max_val = np.max(np.abs(total_bgm))
    if max_val > 0:
        total_bgm = (total_bgm / max_val) * 0.65
        
    out_path = os.path.abspath("public/audio/devotional_bgm_master.wav")
    wavfile.write(out_path, sr, (total_bgm * 32767).astype(np.int16))
    print(f"Generated Low-Pitch Mellow Devotional Soundtrack: {out_path}", flush=True)

if __name__ == '__main__':
    generate_devotional_bgm_mellow()
