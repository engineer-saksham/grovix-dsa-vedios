import os
import sys
import time
import cv2
import numpy as np
import subprocess
import imageio_ffmpeg

def main():
    print("=== Assembling 6-Scene Cinematic Film: 'A BLESSING FROM HEAVEN' ===", flush=True)
    t_start = time.time()
    
    # 1. Assets
    real_video_path = os.path.abspath("out/Garima_Deeksha_Realistic_Video.mp4")
    clean_speech_path = os.path.abspath("out/revised_assets/clean_stage_speech_w2l.mp4")
    
    img_garima_reaction = cv2.imread(os.path.abspath("out/cinematic_scenes/scene2_garima_reaction.jpg"))
    img_meeting_twoshot = cv2.imread(os.path.abspath("out/cinematic_scenes/scene3_meeting_twoshot.jpg"))
    img_blessing = cv2.imread(os.path.abspath("out/blessing_dharmik_fixed.jpg"))
    img_final_peace = cv2.imread(os.path.abspath("out/cinematic_scenes/scene6_final_peace.jpg"))
    
    audio_path = os.path.abspath("public/audio/garima_deeksha_audio.mp3")
    
    temp_nosound = os.path.abspath("out/revised_assets/cinematic_6scene_nosound.mp4")
    final_output = os.path.abspath("out/Garima_Deeksha_Revised_Master.mp4")
    os.makedirs("out/revised_assets", exist_ok=True)
    
    target_w, target_h = 720, 1280
    fps = 30.0
    fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    writer = cv2.VideoWriter(temp_nosound, fourcc, fps, (target_w, target_h))
    
    total_written = 0
    
    # Helper for smooth cinematic dolly zoom
    def write_cinematic_shot(img, n_frames, z_start=1.00, z_end=1.05, cx=0.5, cy=0.45, fade_out=0):
        nonlocal total_written
        ih, iw, _ = img.shape
        for idx in range(n_frames):
            prog = idx / float(n_frames)
            z = z_start + prog * (z_end - z_start)
            zw = int(iw / z)
            zh = int(ih / z)
            center_x = int(iw * cx)
            center_y = int(ih * cy)
            x1 = max(0, min(iw - zw, center_x - zw // 2))
            y1 = max(0, min(ih - zh, center_y - zh // 2))
            
            crop = img[y1 : y1 + zh, x1 : x1 + zw]
            fr = cv2.resize(crop, (target_w, target_h), interpolation=cv2.INTER_CUBIC)
            
            if fade_out > 0 and idx >= n_frames - fade_out:
                f_prog = (idx - (n_frames - fade_out)) / float(fade_out)
                fade = 1.0 - f_prog
                fr = (fr.astype(np.float32) * fade).astype(np.uint8)
                
            writer.write(fr)
            total_written += 1

    # -------------------------------------------------------------------------
    # SCENE 1: THE ELDERLY MAN DESCENDS FROM HEAVEN (0.0s - 7.0s = 210 frames)
    # Wide establishing shot of the heavenly staircase with soft clouds & golden sunlight.
    # The grandfather slowly descends the stairs step by step in white Jain attire.
    # Audio: Silent / peaceful heavenly ambience.
    # -------------------------------------------------------------------------
    print("1. Writing Scene 1: Descending from Heaven (210 frames ~ 7.0s)...", flush=True)
    cap_real = cv2.VideoCapture(real_video_path)
    cap_real.set(cv2.CAP_PROP_POS_FRAMES, 240)
    stairs_frames = []
    for _ in range(140):
        ret, fr = cap_real.read()
        if not ret: break
        if fr.shape[:2] != (target_h, target_w):
            fr = cv2.resize(fr, (target_w, target_h))
        stairs_frames.append(fr)
    cap_real.release()
    
    # Smooth slight slow-motion to 210 frames
    n_stairs = len(stairs_frames)
    for idx in range(210):
        pos = (idx / 210.0) * (n_stairs - 1)
        i0 = int(pos)
        i1 = min(i0 + 1, n_stairs - 1)
        frac = pos - i0
        fr = cv2.addWeighted(stairs_frames[i0], 1.0 - frac, stairs_frames[i1], frac, 0)
        writer.write(fr)
        total_written += 1
    print(f"Scene 1 done. Total: {total_written} frames.", flush=True)
    
    # -------------------------------------------------------------------------
    # SCENE 2: GARIMA NOTICES HIM (7.0s - 12.0s = 150 frames = 5.0s)
    # Garima standing peacefully in spiritual environment notices him approaching.
    # Emotional recognition, eyes moist, subtle beautiful smile.
    # Close-up of her eyes and expressions.
    # -------------------------------------------------------------------------
    print("2. Writing Scene 2: Garima Notices Him (150 frames ~ 5.0s)...", flush=True)
    write_cinematic_shot(img_garima_reaction, 150, z_start=1.00, z_end=1.05, cx=0.50, cy=0.40)
    print(f"Scene 2 done. Total: {total_written} frames.", flush=True)
    
    # -------------------------------------------------------------------------
    # SCENE 3: THE EMOTIONAL MEETING (12.0s - 16.0s = 120 frames = 4.0s)
    # Grandfather approaches Garima, they stand face-to-face in mutual love and tears.
    # Brief emotional silence before dialogue begins.
    # -------------------------------------------------------------------------
    print("3. Writing Scene 3: The Emotional Meeting Face-to-Face (120 frames ~ 4.0s)...", flush=True)
    write_cinematic_shot(img_meeting_twoshot, 120, z_start=1.00, z_end=1.04, cx=0.50, cy=0.48)
    print(f"Scene 3 done. Total: {total_written} frames.", flush=True)
    
    # -------------------------------------------------------------------------
    # SCENE 4: COMPLETE HINDI DIALOGUE AND LIP SYNC (16.0s - 64.33s = 1450 frames = 48.33s)
    # Audio begins at exactly 16.000s: 'मेरी प्यारी गरिमा, आज का दिन मेरे लिए भी कितना ख़ास होता...'
    # Grandfather speaking on stage with natural open hand gestures (no repetitive hand folds).
    # Accurate Hindi lip synchronization (Wav2Lip) on every spoken word.
    # -------------------------------------------------------------------------
    print("4. Writing Scene 4: Complete Hindi Dialogue with Lip-Sync (1450 frames)...", flush=True)
    cap_speech = cv2.VideoCapture(clean_speech_path)
    for _ in range(1450):
        ret, fr = cap_speech.read()
        if not ret: break
        if fr.shape[:2] != (target_h, target_w):
            fr = cv2.resize(fr, (target_w, target_h))
        writer.write(fr)
        total_written += 1
    cap_speech.release()
    print(f"Scene 4 done. Total: {total_written} frames.", flush=True)
    
    # -------------------------------------------------------------------------
    # SCENE 5: BLESSING GESTURE (64.33s - 88.0s = 710 frames = 23.67s)
    # Audio at 64.33s (Audio 48.33s): 'तेरे सिर पर हाथ रखूँ... और प्यार से कहूँ मेरी बच्ची मुझे तुझ पर बहुत गर्व है...'
    # Grandfather raises his right hand and gently places it on Garima's head!
    # Garima standing in sacred traditional red/saffron DHARMIK wedding/deeksha attire!
    # Golden shafts of divine light, subtle bokeh petals.
    # Strictly only Grandfather and Garima!
    # -------------------------------------------------------------------------
    print("5. Writing Scene 5: Sacred Dharmik Blessing Climax (710 frames ~ 23.67s)...", flush=True)
    write_cinematic_shot(img_blessing, 710, z_start=1.00, z_end=1.05, cx=0.48, cy=0.46)
    print(f"Scene 5 done. Total: {total_written} frames.", flush=True)
    
    # -------------------------------------------------------------------------
    # SCENE 6: FINAL BLESSINGS AND PEACEFUL ENDING (88.0s - 97.0s = 270 frames = 9.0s)
    # Audio: 'खूब आगे बढ़ना मेरी लाडली... तेरा दादा हमेशा तुझे आशीर्वाद देता रहेगा।'
    # Grandfather smiling lovingly with immense pride, Garima smiling peacefully.
    # Slow cinematic zoom and gentle fade to black over last 45 frames.
    # NO subtitles, NO watermark.
    # -------------------------------------------------------------------------
    print("6. Writing Scene 6: Final Blessings and Peaceful Ending (270 frames ~ 9.0s)...", flush=True)
    write_cinematic_shot(img_final_peace, 270, z_start=1.00, z_end=1.05, cx=0.50, cy=0.45, fade_out=45)
    print(f"Scene 6 done. Total: {total_written} frames.", flush=True)
    
    writer.release()
    print(f"\nTotal video frames: {total_written} ({total_written/fps:.2f}s).", flush=True)
    
    # -------------------------------------------------------------------------
    # 7. MULTIPLEX AUDIO WITH FFMPEG
    # Opening duration = 210 + 150 + 120 = 480 frames = exactly 16.000s!
    # Delay audio by exactly 16000ms so dialogue begins when they meet face-to-face!
    # -------------------------------------------------------------------------
    print("\nMultiplexing Audio with FFmpeg (adelay=16000|16000)...", flush=True)
    ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
    cmd = [
        ffmpeg_exe, "-y",
        "-i", temp_nosound,
        "-i", audio_path,
        "-filter_complex", "[1:a]adelay=16000|16000[a]",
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
        
    print(f"\nSUCCESS! 6-Scene Master Film generated at: {final_output}", flush=True)
    print(f"Total time elapsed: {time.time() - t_start:.2f}s", flush=True)

if __name__ == "__main__":
    main()
