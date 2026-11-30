import os
import sys
import time
import cv2
import numpy as np
import subprocess
import imageio_ffmpeg

def zoom_frame(img, zoom, target_w=720, target_h=1280, cx=0.5, cy=0.45):
    """Applies smooth cinematic zoom/pan centered at (cx, cy)"""
    ih, iw, _ = img.shape
    target_aspect = target_w / float(target_h)
    img_aspect = iw / float(ih)
    
    if img_aspect > target_aspect:
        base_h = ih
        base_w = int(ih * target_aspect)
    else:
        base_w = iw
        base_h = int(iw / target_aspect)
        
    crop_w = int(base_w / zoom)
    crop_h = int(base_h / zoom)
    
    center_x = int(iw * cx)
    center_y = int(ih * cy)
    
    x1 = max(0, min(iw - crop_w, center_x - crop_w // 2))
    y1 = max(0, min(ih - crop_h, center_y - crop_h // 2))
    x2 = x1 + crop_w
    y2 = y1 + crop_h
    
    crop = img[y1:y2, x1:x2]
    return cv2.resize(crop, (target_w, target_h), interpolation=cv2.INTER_LINEAR)

def main():
    print("=== Assembling Master Revised Video (Strict 2 Characters) ===", flush=True)
    t_start = time.time()
    
    # Assets
    prev_swapped_video = os.path.abspath("out/Garima_Deeksha_Realistic_Video.mp4")
    dada_speech_video = os.path.abspath("out/revised_assets/dada_speech_master.mp4")
    audio_path = os.path.abspath("public/audio/garima_deeksha_audio.mp3")
    
    img_garima_waiting = cv2.imread(os.path.abspath("public/images/deeksha/scene_garima_waiting_solo.jpg"))
    img_garima_reaction = cv2.imread(os.path.abspath("public/images/deeksha/scene_garima_reaction_emotional.jpg"))
    img_arrival_twoshot = cv2.imread(os.path.abspath("public/images/deeksha/scene_arrival_twoshot.jpg"))
    img_blessing = cv2.imread(os.path.abspath("out/revised_assets/blessing_2character_perfect.jpg"))
    img_final_peace = cv2.imread(os.path.abspath("public/images/deeksha/scene_final_peace.jpg"))
    
    target_w, target_h = 720, 1280
    fps = 30.0
    
    temp_nosound = os.path.abspath("out/revised_assets/master_assembly_nosound.mp4")
    final_output = os.path.abspath("out/Garima_Deeksha_Revised_Master.mp4")
    
    fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    writer = cv2.VideoWriter(temp_nosound, fourcc, fps, (target_w, target_h))
    
    # -------------------------------------------------------------
    # SEQUENCE 1: SILENT OPENING (14.0s = 420 frames)
    # -------------------------------------------------------------
    print("1. Writing Sequence 1: Silent Opening (0.0s - 14.0s = 420 frames)...", flush=True)
    cap_prev = cv2.VideoCapture(prev_swapped_video)
    
    # Cut 1: Heavenly Golden Staircase Opening (0.0s - 3.5s = 105 frames)
    cap_prev.set(cv2.CAP_PROP_POS_FRAMES, 0)
    for _ in range(105):
        ret, frame = cap_prev.read()
        if not ret: break
        writer.write(cv2.resize(frame, (target_w, target_h)))
        
    # Cut 2: Grandfather descending heavenly stairs (already face swapped with Dada ji) (3.5s - 8.0s = 135 frames)
    cap_prev.set(cv2.CAP_PROP_POS_FRAMES, 240)
    for _ in range(135):
        ret, frame = cap_prev.read()
        if not ret: break
        writer.write(cv2.resize(frame, (target_w, target_h)))
    cap_prev.release()
    
    # Cut 3: Garima waiting solo in sacred mandap, looking up (8.0s - 11.5s = 105 frames)
    for i in range(105):
        zoom = 1.0 + 0.05 * (i / 105.0)
        frame = zoom_frame(img_garima_waiting, zoom, target_w, target_h, cx=0.5, cy=0.4)
        writer.write(frame)
        
    # Cut 4: Arrival Two-Shot (Grandfather reaches Garima, mutual eye contact) (11.5s - 14.0s = 75 frames)
    for i in range(75):
        zoom = 1.0 + 0.03 * (i / 75.0)
        frame = zoom_frame(img_arrival_twoshot, zoom, target_w, target_h, cx=0.5, cy=0.48)
        writer.write(frame)
        
    print("Silent opening complete: 420 frames written.", flush=True)
    
    # -------------------------------------------------------------
    # SEQUENCE 2: SACRED DIALOGUE (14.0s to 82.0s = 68.0s = 2040 frames)
    # Audio starts at 0:00 at timeline frame 420!
    # -------------------------------------------------------------
    print("2. Writing Sequence 2: Sacred Dialogue & Reactions (14.0s - 82.0s = 2040 frames)...", flush=True)
    cap_dada = cv2.VideoCapture(dada_speech_video)
    
    def write_dada_clip(start_frame, count):
        cap_dada.set(cv2.CAP_PROP_POS_FRAMES, start_frame)
        for _ in range(count):
            ret, fr = cap_dada.read()
            if not ret: break
            writer.write(cv2.resize(fr, (target_w, target_h)))
            
    # Cut 5: Dada ji Speaking ("Meri pyari poti Garima...") (Audio 0s - 10s = frames 0..300)
    print(" -> Cut 5: Dada ji speaking (Audio 0s..10s)", flush=True)
    write_dada_clip(0, 300)
        
    # Cut 6: Garima Reaction Emotional (Audio 10s - 20s = 300 frames)
    # She listens with tears of joy, gentle smile, deep devotion. NO mouth movement!
    print(" -> Cut 6: Garima emotional reaction (Audio 10s..20s)", flush=True)
    for i in range(300):
        zoom = 1.0 + 0.06 * (i / 300.0)
        frame = zoom_frame(img_garima_reaction, zoom, target_w, target_h, cx=0.5, cy=0.4)
        writer.write(frame)
        
    # Cut 7: Dada ji Speaking ("Dharma aur satya...") (Audio 20s - 34s = frames 600..1020)
    print(" -> Cut 7: Dada ji speaking (Audio 20s..34s)", flush=True)
    write_dada_clip(600, 420)
        
    # Cut 8: Two-Shot Interaction (Audio 34s - 44s = 300 frames)
    print(" -> Cut 8: Two-shot interaction (Audio 34s..44s)", flush=True)
    for i in range(300):
        zoom = 1.0 + 0.04 * (i / 300.0)
        frame = zoom_frame(img_arrival_twoshot, zoom, target_w, target_h, cx=0.5, cy=0.48)
        writer.write(frame)
        
    # Cut 9: Dada ji Speaking ("Dhairya aur karuna...") (Audio 44s - 58s = frames 1320..1740)
    print(" -> Cut 9: Dada ji speaking (Audio 44s..58s)", flush=True)
    write_dada_clip(1320, 420)
        
    # Cut 10: Garima Deep Devotion Reaction (Audio 58s - 68s = 300 frames)
    print(" -> Cut 10: Garima devotion reaction (Audio 58s..68s)", flush=True)
    for i in range(300):
        zoom = 1.02 + 0.05 * (i / 300.0)
        frame = zoom_frame(img_garima_reaction, zoom, target_w, target_h, cx=0.5, cy=0.38)
        writer.write(frame)
        
    cap_dada.release()
    print("Sacred dialogue complete: 2040 frames written.", flush=True)
    
    # -------------------------------------------------------------
    # SEQUENCE 3: THE BLESSING MOMENT (82.0s - 93.0s = 11.0s = 330 frames)
    # Audio: "Sada sukhi raho, mera aashirwad sadaiv tumhare sath hai..." (Audio 68s - 79s)
    # -------------------------------------------------------------
    print("3. Writing Sequence 3: The Blessing Moment (82.0s - 93.0s = 330 frames)...", flush=True)
    for i in range(330):
        zoom = 1.0 + 0.08 * (i / 330.0)
        frame = zoom_frame(img_blessing, zoom, target_w, target_h, cx=0.55, cy=0.5)
        writer.write(frame)
        
    # -------------------------------------------------------------
    # SEQUENCE 4: FINAL EMOTIONAL ENDING & ASCENSION (93.0s - 98.93s = 178 frames)
    # -------------------------------------------------------------
    print("4. Writing Sequence 4: Final Emotional Ending (93.0s - 98.93s = 178 frames)...", flush=True)
    for i in range(178):
        zoom = 1.04 - 0.04 * (i / 178.0)
        frame = zoom_frame(img_final_peace, zoom, target_w, target_h, cx=0.5, cy=0.48)
        if i >= 148:
            alpha = (178 - i) / 30.0
            frame = (frame * alpha).astype(np.uint8)
        writer.write(frame)
        
    writer.release()
    print(f"Master video stream written to {temp_nosound}", flush=True)
    
    # -------------------------------------------------------------
    # MULTIPLEX AUDIO WITH 14.000s SILENT OPENING DELAY
    # -------------------------------------------------------------
    print("\n--- Multiplexing Audio with FFmpeg (14.0s Silent Delay) ---", flush=True)
    ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
    
    cmd = [
        ffmpeg_exe, "-y",
        "-i", temp_nosound,
        "-i", audio_path,
        "-filter_complex", "[1:a]adelay=14000|14000[a]",
        "-map", "0:v",
        "-map", "[a]",
        "-c:v", "libx264",
        "-preset", "fast",
        "-crf", "18",
        "-pix_fmt", "yuv420p",
        "-c:a", "aac",
        "-b:a", "192k",
        "-shortest",
        final_output
    ]
    print("Executing FFmpeg command:", " ".join(cmd), flush=True)
    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    if res.returncode != 0:
        print("FFmpeg stderr:", res.stderr, flush=True)
        raise RuntimeError("FFmpeg multiplexing failed!")
        
    if os.path.exists(temp_nosound):
        os.remove(temp_nosound)
        
    # Verify final video
    cap_final = cv2.VideoCapture(final_output)
    final_frames = int(cap_final.get(cv2.CAP_PROP_FRAME_COUNT))
    final_fps = cap_final.get(cv2.CAP_PROP_FPS)
    final_dur = final_frames / final_fps if final_fps > 0 else 0
    cap_final.release()
    
    total_time = time.time() - t_start
    print(f"\n==========================================", flush=True)
    print(f"REVISED MASTER VIDEO GENERATED in {total_time:.1f}s ({total_time/60:.2f} mins)!", flush=True)
    print(f"Output File: {final_output}", flush=True)
    print(f"Total Frames: {final_frames}, FPS: {final_fps}, Duration: {final_dur:.2f}s", flush=True)
    print(f"==========================================", flush=True)

if __name__ == '__main__':
    main()
