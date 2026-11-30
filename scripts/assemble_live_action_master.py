import os
import sys
import time
import cv2
import numpy as np
import subprocess
import imageio_ffmpeg

def main():
    print("=== Assembling 100% Real Live-Action Master Video ===", flush=True)
    t_start = time.time()
    
    # 1. Input Assets
    real_video_path = os.path.abspath("out/Garima_Deeksha_Realistic_Video.mp4")
    speech_master_path = os.path.abspath("out/revised_assets/dada_speech_master.mp4")
    audio_path = os.path.abspath("public/audio/garima_deeksha_audio.mp3")
    
    temp_nosound = os.path.abspath("out/revised_assets/live_action_master_nosound.mp4")
    final_output = os.path.abspath("out/Garima_Deeksha_Revised_Master.mp4")
    os.makedirs("out/revised_assets", exist_ok=True)
    
    # 2. Dimensions & Output Writer
    target_w, target_h = 720, 1280
    fps = 30.0
    fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    writer = cv2.VideoWriter(temp_nosound, fourcc, fps, (target_w, target_h))
    
    # 3. Read Real Source Video
    cap_real = cv2.VideoCapture(real_video_path)
    real_total = int(cap_real.get(cv2.CAP_PROP_FRAME_COUNT))
    print(f"Loaded Real Video: {real_total} frames", flush=True)
    
    # 4. Read Speech Master Video (Wav2Lip Lip-Synced on Stage)
    cap_speech = cv2.VideoCapture(speech_master_path)
    speech_total = int(cap_speech.get(cv2.CAP_PROP_FRAME_COUNT))
    print(f"Loaded Speech Master Video: {speech_total} frames", flush=True)
    
    # Cache blessing frames (2045..2285 = 240 frames) with the groom cropped out
    print("Caching cropped blessing frames (ONLY Grandfather + Garima)...", flush=True)
    cap_real.set(cv2.CAP_PROP_POS_FRAMES, 2045)
    bless_frames = []
    zoom = 1.70
    crop_w = int(target_w / zoom)
    crop_h = int(target_h / zoom)
    x1 = 0
    y1 = int(target_h * 0.08)
    
    for f in range(2045, 2285):
        ret, fr = cap_real.read()
        if not ret: break
        crop = fr[y1 : y1 + crop_h, x1 : x1 + crop_w]
        res = cv2.resize(crop, (target_w, target_h), interpolation=cv2.INTER_CUBIC)
        bless_frames.append(res)
    print(f"Cached {len(bless_frames)} cropped blessing frames.", flush=True)
    
    total_written = 0
    
    # -------------------------------------------------------------------------
    # PART 1: SILENT OPENING (0.0s - 4.5s = 135 frames)
    # Uncle descending from heaven down the celestial stairs in golden light.
    # User requirement: "phla 4 5 sec unko uppr sa neecha aana deah"
    # Audio is completely silent during stairs descent.
    # -------------------------------------------------------------------------
    print("Writing Part 1: Uncle descending stairs from heaven (0.0s - 4.5s = 135 frames)...", flush=True)
    cap_real.set(cv2.CAP_PROP_POS_FRAMES, 240)
    for _ in range(135):
        ret, fr = cap_real.read()
        if not ret: break
        if fr.shape[:2] != (target_h, target_w):
            fr = cv2.resize(fr, (target_w, target_h))
        writer.write(fr)
        total_written += 1
        
    print(f"Part 1 done. Total written: {total_written} frames.", flush=True)
    
    # -------------------------------------------------------------------------
    # PART 2: WALKING ACROSS VENUE (Audio 0:00 - 0:12 = 360 frames = Timeline 4.5s - 16.5s)
    # Audio begins at exactly 4.5s: 'मेरी प्यारी गरिमा, आज का दिन मेरे लिए भी कितना ख़ास होता...'
    # Grandfather walking forward across the venue hall towards the stage.
    # -------------------------------------------------------------------------
    print("Writing Part 2: Walking across venue hall (Audio 0:00 - 0:12 = 360 frames)...", flush=True)
    cap_real.set(cv2.CAP_PROP_POS_FRAMES, 375)
    for _ in range(360):
        ret, fr = cap_real.read()
        if not ret: break
        if fr.shape[:2] != (target_h, target_w):
            fr = cv2.resize(fr, (target_w, target_h))
        writer.write(fr)
        total_written += 1
        
    print(f"Part 2 done. Total written: {total_written} frames.", flush=True)
    
    # -------------------------------------------------------------------------
    # PART 3: STAGE SPEAKING WITH WAV2LIP LIP-SYNC (Audio 0:12 - 0:51.5 = 1185 frames = Timeline 16.5s - 56.0s)
    # Grandfather on stage with gestures, mouth perfectly matching spoken Hindi words.
    # We read frames 360..1545 from dada_speech_master.mp4 (1-to-1 sync with audio).
    # -------------------------------------------------------------------------
    print("Writing Part 3: Lip-Synced Stage Speech (Audio 0:12 - 0:51.5 = 1185 frames)...", flush=True)
    cap_speech.set(cv2.CAP_PROP_POS_FRAMES, 360)
    for i in range(1185):
        ret, fr = cap_speech.read()
        if not ret: break
        if fr.shape[:2] != (target_h, target_w):
            fr = cv2.resize(fr, (target_w, target_h))
        writer.write(fr)
        total_written += 1
        
    print(f"Part 3 done. Total written: {total_written} frames.", flush=True)
    
    # -------------------------------------------------------------------------
    # PART 4: REAL LIVE-ACTION BLESSING SCENE (Audio 0:51.5 - 0:74.8 = 700 frames = Timeline 56.0s - 79.3s)
    # Audio: 'तेरे सिर पर हाथ रखूँ... और प्यार से कहूँ मेरी बच्ची मुझे तुझ पर बहुत गर्व है...'
    # Grandfather physically raises hand and places it on Garima's head!
    # Groom is completely cropped out. Only Grandfather and Garima.
    # -------------------------------------------------------------------------
    print("Writing Part 4: Real Live-Action Blessing (700 frames)...", flush=True)
    n_bless = len(bless_frames)
    
    # Helper for buttery-smooth sub-frame blending
    def get_blended_frame(pos):
        i0 = int(pos)
        i1 = min(i0 + 1, n_bless - 1)
        frac = pos - i0
        if frac <= 0.001:
            return bless_frames[i0]
        return cv2.addWeighted(bless_frames[i0], 1.0 - frac, bless_frames[i1], frac, 0)

    # Phase A: Emotional eye contact & connection (140 frames ~ 4.7s) -> frames 0..60
    for idx in range(140):
        pos = (idx / 140.0) * 60.0
        writer.write(get_blended_frame(pos))
        total_written += 1
        
    # Phase B: Raising hand and resting on head (260 frames ~ 8.7s) -> frames 60..160
    for idx in range(260):
        pos = 60.0 + (idx / 260.0) * 100.0
        writer.write(get_blended_frame(pos))
        total_written += 1
        
    # Phase C: Sacred holding of blessing on head (300 frames ~ 10.0s) -> frames 160..239
    for idx in range(300):
        pos = 160.0 + (idx / 300.0) * (n_bless - 1 - 160.0)
        writer.write(get_blended_frame(pos))
        total_written += 1
        
    print(f"Part 4 done. Total written: {total_written} frames.", flush=True)
    
    # -------------------------------------------------------------------------
    # PART 5: SACRED FINALE & PEACEFUL FADE-OUT (Audio 0:74.8 - 0:80.96 = 184 frames = Timeline 79.3s - 85.5s)
    # Audio: 'खूब आगे बढ़ना मेरी लाडली... तेरा दादा हमेशा तुझे अपना आशीर्वाद देता रहेगा।'
    # Grandfather and Garima in peaceful blessing, slow subtle zoom, gentle fade to black over last 40 frames.
    # NO promotional watermark logo!
    # -------------------------------------------------------------------------
    print("Writing Part 5: Sacred Finale & Peaceful Fade-Out (184 frames)...", flush=True)
    last_frame = bless_frames[-1].copy()
    
    for idx in range(184):
        # Subtle slow zoom
        z = 1.0 + (idx / 184.0) * 0.05
        zh, zw = int(target_h / z), int(target_w / z)
        zx = (target_w - zw) // 2
        zy = (target_h - zh) // 2
        fr_zoom = cv2.resize(last_frame[zy : zy + zh, zx : zx + zw], (target_w, target_h), interpolation=cv2.INTER_LINEAR)
        
        # Fade to black over last 40 frames
        if idx >= 144:
            fade = 1.0 - ((idx - 144) / 40.0)
            fr_zoom = (fr_zoom.astype(np.float32) * fade).astype(np.uint8)
            
        writer.write(fr_zoom)
        total_written += 1
        
    print(f"Part 5 done. Total written: {total_written} frames.", flush=True)
    
    # Clean up video capture & writer
    cap_real.release()
    cap_speech.release()
    writer.release()
    
    print(f"\nVideo stream generated: {total_written} frames ({total_written/fps:.2f}s).", flush=True)
    
    # -------------------------------------------------------------------------
    # 5. MULTIPLEX AUDIO WITH FFMPEG
    # Delay audio by exactly 4500ms so narration begins when Uncle finishes stairs arrival!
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
        
    print(f"\nSUCCESS! Master video generated at: {final_output}", flush=True)
    print(f"Total time elapsed: {time.time() - t_start:.2f}s", flush=True)

if __name__ == "__main__":
    main()
