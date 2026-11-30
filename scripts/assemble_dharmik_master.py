import os
import sys
import time
import math
import random
import cv2
import numpy as np
import subprocess
import imageio_ffmpeg

def create_rose_petal_sprite(size=28):
    """Creates a soft, realistic rose petal sprite with alpha channel"""
    sprite = np.zeros((size, size, 4), dtype=np.uint8)
    center = (size // 2, size // 2)
    axes = (size // 2 - 2, size // 3)
    # Draw pink/red petal ellipse
    cv2.ellipse(sprite, center, axes, 30, 0, 360, (60, 40, 220, 230), -1, cv2.LINE_AA)
    # Inner highlight
    cv2.ellipse(sprite, center, (axes[0]-3, axes[1]-2), 30, 0, 360, (90, 70, 245, 255), -1, cv2.LINE_AA)
    return sprite

def main():
    print("=== Assembling Final Master Video (100% Dharmik + Silent Stairs + Perfect Lip-Sync) ===", flush=True)
    t_start = time.time()
    
    # 1. Assets
    real_video_path = os.path.abspath("out/Garima_Deeksha_Realistic_Video.mp4")
    clean_speech_path = os.path.abspath("out/revised_assets/clean_stage_speech_w2l.mp4")
    blessing_img_path = os.path.abspath("out/blessing_dharmik_fixed.jpg")
    audio_path = os.path.abspath("public/audio/garima_deeksha_audio.mp3")
    
    temp_nosound = os.path.abspath("out/revised_assets/dharmik_master_nosound.mp4")
    final_output = os.path.abspath("out/Garima_Deeksha_Revised_Master.mp4")
    os.makedirs("out/revised_assets", exist_ok=True)
    
    target_w, target_h = 720, 1280
    fps = 30.0
    fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    writer = cv2.VideoWriter(temp_nosound, fourcc, fps, (target_w, target_h))
    
    total_written = 0
    
    # -------------------------------------------------------------------------
    # PART 1: SILENT STAIRS DESCENT (0.0s - 4.5s = 135 frames)
    # Uncle descending from heaven down the celestial stairs in golden light.
    # Audio is completely silent.
    # -------------------------------------------------------------------------
    print("1. Writing Part 1: Silent Stairs Opening (0.0s - 4.5s = 135 frames)...", flush=True)
    cap_real = cv2.VideoCapture(real_video_path)
    cap_real.set(cv2.CAP_PROP_POS_FRAMES, 240)
    for _ in range(135):
        ret, fr = cap_real.read()
        if not ret: break
        if fr.shape[:2] != (target_h, target_w):
            fr = cv2.resize(fr, (target_w, target_h))
        writer.write(fr)
        total_written += 1
    cap_real.release()
    print(f"Part 1 done. Total written: {total_written} frames.", flush=True)
    
    # -------------------------------------------------------------------------
    # PART 2: DIGNIFIED STAGE SPEECH (4.5s - 52.83s = 1450 frames = 48.33 seconds)
    # Audio starts at 4.5s: 'मेरी प्यारी गरिमा, आज का दिन मेरे लिए भी कितना ख़ास होता...'
    # Uncle on stage speaking with live hand gestures.
    # No repetitive hand folds! Every word lip-synced with Wav2Lip GAN!
    # -------------------------------------------------------------------------
    print("2. Writing Part 2: Lip-Synced Stage Speech (1450 frames)...", flush=True)
    cap_speech = cv2.VideoCapture(clean_speech_path)
    for _ in range(1450):
        ret, fr = cap_speech.read()
        if not ret: break
        if fr.shape[:2] != (target_h, target_w):
            fr = cv2.resize(fr, (target_w, target_h))
        writer.write(fr)
        total_written += 1
    cap_speech.release()
    print(f"Part 2 done. Total written: {total_written} frames.", flush=True)
    
    # -------------------------------------------------------------------------
    # PART 3: THE SACRED DHARMIK BLESSING CLIMAX (52.83s - 85.47s = 979 frames = 32.63 seconds)
    # Audio at 52.83s: 'तेरे सिर पर हाथ रखूँ... और प्यार से कहूँ मेरी बच्ची मुझे तुझ पर बहुत गर्व है...'
    # Grandfather placing his right hand on Garima's head!
    # Garima standing in sacred traditional red/saffron DHARMIK attire!
    # Clean, crystal-clear photorealistic framing with subtle cinematic push-in!
    # STRICTLY ONLY TWO CHARACTERS! No third person anywhere!
    # -------------------------------------------------------------------------
    print("3. Writing Part 3: Sacred Dharmik Blessing Climax (979 frames)...", flush=True)
    bless_img = cv2.imread(blessing_img_path)
    bh, bw, _ = bless_img.shape
        
    TOTAL_BLESS_FRAMES = 979
    for idx in range(TOTAL_BLESS_FRAMES):
        # Cinematic slow zoom (1.00 -> 1.05) pushing gently towards faces and blessing hand
        z = 1.00 + (idx / float(TOTAL_BLESS_FRAMES)) * 0.05
        zw = int(bw / z)
        zh = int(bh / z)
        cx = int(bw * 0.48)
        cy = int(bh * 0.46)
        x1 = max(0, min(bw - zw, cx - zw // 2))
        y1 = max(0, min(bh - zh, cy - zh // 2))
        
        crop = bless_img[y1 : y1 + zh, x1 : x1 + zw]
        fr = cv2.resize(crop, (target_w, target_h), interpolation=cv2.INTER_CUBIC)
                    
        # Fade to black over last 45 frames (peaceful devotional outro)
        if idx >= TOTAL_BLESS_FRAMES - 45:
            fade = 1.0 - ((idx - (TOTAL_BLESS_FRAMES - 45)) / 45.0)
            fr = (fr.astype(np.float32) * fade).astype(np.uint8)
            
        writer.write(fr)
        total_written += 1
        
    writer.release()
    print(f"\nAll {total_written} master frames written. Duration: {total_written/fps:.2f}s.", flush=True)
    
    # -------------------------------------------------------------------------
    # 4. MULTIPLEX AUDIO WITH FFMPEG
    # Delay audio by exactly 4500ms so narration begins when Uncle is on stage!
    # -------------------------------------------------------------------------
    print("\nMultiplexing Audio with FFmpeg (adelay=4500|4500)...", flush=True)
    ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
    cmd = [
        ffmpeg_exe, "-y",
        "-i", temp_nosound,
        "-i", audio_path,
        "-filter_complex", "[1:a]adelay=4500|4500[a]",
        "-map", "0:v",
        "-map", "[a]",
        "-c:v", "libx264",
        "-preset", "fast",
        "-crf", "18",
        "-c:a", "aac",
        "-b:a", "192k",
        "-shortest",
        final_output
    ]
    
    p = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    if p.returncode != 0:
        print("FFmpeg error:", p.stderr, flush=True)
        sys.exit(1)
        
    print(f"\nSUCCESS! Master Dharmik Video generated at: {final_output}", flush=True)
    print(f"Total time elapsed: {time.time() - t_start:.2f}s", flush=True)

if __name__ == "__main__":
    main()
