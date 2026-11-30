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
    print("=== Assembling Perfect Garima Deeksha Video (4.5s Stairs Opening + Perfect Lip-Sync) ===", flush=True)
    t_start = time.time()
    
    # Input Assets
    ref_video_path = os.path.abspath("C:/Users/saksh/.gemini/antigravity/brain/05e0d1aa-a6c1-4cae-b5f5-774ae5147bf0/.user_uploaded/media_1795517533119_0a509fb5.mp4")
    prev_stairs_video = os.path.abspath("out/Garima_Deeksha_Realistic_Video.mp4")
    dada_lipsync_video = os.path.abspath("out/revised_assets/dada_heaven_lipsync_full.mp4")
    audio_path = os.path.abspath("public/audio/garima_deeksha_audio.mp3")
    
    img_garima_reaction = cv2.imread(os.path.abspath("public/images/deeksha/scene_garima_reaction_emotional.jpg"))
    img_blessing = cv2.imread(os.path.abspath("public/images/deeksha/scene3_dada_blessing.jpg"))
    img_final_peace = cv2.imread(os.path.abspath("public/images/deeksha/scene_final_peace.jpg"))
    
    target_w, target_h = 720, 1280
    fps = 30.0
    
    temp_nosound = os.path.abspath("out/revised_assets/master_perfect_nosound.mp4")
    final_output = os.path.abspath("out/Garima_Deeksha_Revised_Master.mp4")
    
    fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    writer = cv2.VideoWriter(temp_nosound, fourcc, fps, (target_w, target_h))
    
    # -------------------------------------------------------------
    # 1. OPENING: EXACTLY 4.5 SECONDS (135 frames)
    # "phla 4 5 sec unko uppr sa neecha aana deah"
    # -------------------------------------------------------------
    print("1. Writing Opening: 4.5s descending stairs (Frames 0..135)...", flush=True)
    
    # Gate opening (0.0s - 1.5s = 45 frames)
    cap_ref = cv2.VideoCapture(ref_video_path)
    cap_ref.set(cv2.CAP_PROP_POS_FRAMES, 0)
    for _ in range(45):
        ret, frame = cap_ref.read()
        if not ret: break
        writer.write(cv2.resize(frame, (target_w, target_h)))
    cap_ref.release()
    
    # Grandfather descending stairs (1.5s - 4.5s = 90 frames)
    # Using the face-swapped stairs descent frames
    cap_stairs = cv2.VideoCapture(prev_stairs_video)
    cap_stairs.set(cv2.CAP_PROP_POS_FRAMES, 240)
    for _ in range(90):
        ret, frame = cap_stairs.read()
        if not ret: break
        writer.write(cv2.resize(frame, (target_w, target_h)))
    cap_stairs.release()
    
    print("Opening complete: 135 frames written.", flush=True)
    
    # -------------------------------------------------------------
    # 2. AUDIO NARRATION & ACCURATE LIP-SYNC (Starts at 4.5s = Frame 135)
    # Audio starts at 0:00!
    # -------------------------------------------------------------
    print("2. Writing Dialogue & Reaction Sequence with Perfect Lip Sync...", flush=True)
    cap_dada = cv2.VideoCapture(dada_lipsync_video)
    
    def write_dada_clip(start_f, count, zoom_start=1.0, zoom_end=1.05):
        cap_dada.set(cv2.CAP_PROP_POS_FRAMES, start_f)
        for i in range(count):
            ret, fr = cap_dada.read()
            if not ret: break
            zoom = zoom_start + (zoom_end - zoom_start) * (i / float(count))
            fr_zoomed = zoom_frame(fr, zoom, target_w, target_h, cx=0.5, cy=0.35)
            writer.write(fr_zoomed)
            
    # Cut A: Dada ji Speaking ("Meri pyari Garima, aaj ka din...") (Audio 0s..10.0s = 300 frames)
    print(" -> Cut A: Dada ji speaking 'Meri pyari Garima...' (Audio 0s..10s)", flush=True)
    write_dada_clip(0, 300, zoom_start=1.0, zoom_end=1.04)
    
    # Cut B: Garima Emotional Reaction (Audio 10.0s..19.5s = 285 frames)
    # She listens with tears of gratitude, gentle smile, mouth completely closed!
    print(" -> Cut B: Garima emotional reaction (Audio 10s..19.5s)", flush=True)
    for i in range(285):
        zoom = 1.0 + 0.05 * (i / 285.0)
        fr = zoom_frame(img_garima_reaction, zoom, target_w, target_h, cx=0.5, cy=0.40)
        writer.write(fr)
        
    # Cut C: Dada ji Speaking ("Aaj tere jeevan ka sabse anmol din...") (Audio 19.5s..34.0s = 435 frames)
    print(" -> Cut C: Dada ji speaking 'Aaj tere jeevan ka sabse anmol din...' (Audio 19.5s..34s)", flush=True)
    write_dada_clip(585, 435, zoom_start=1.02, zoom_end=1.06)
    
    # Cut D: Garima Devotion Reaction (Audio 34.0s..43.0s = 270 frames)
    print(" -> Cut D: Garima devotion reaction (Audio 34s..43s)", flush=True)
    for i in range(270):
        zoom = 1.02 + 0.05 * (i / 270.0)
        fr = zoom_frame(img_garima_reaction, zoom, target_w, target_h, cx=0.5, cy=0.38)
        writer.write(fr)
        
    # Cut E: Dada ji Speaking ("Man to bahut karta hai ki aaj tere paas baithun...") (Audio 43.0s..55.0s = 360 frames)
    print(" -> Cut E: Dada ji speaking 'Man to bahut karta hai...' (Audio 43s..55s)", flush=True)
    write_dada_clip(1290, 360, zoom_start=1.0, zoom_end=1.05)
    
    cap_dada.release()
    
    # -------------------------------------------------------------
    # 3. THE BLESSING CLIMAX (Audio 55.0s..72.0s = 510 frames)
    # "Sar par hath rakhun... mera aashirwad..."
    # -------------------------------------------------------------
    print("3. Writing The Sacred Blessing Moment (Audio 55s..72s = 510 frames)...", flush=True)
    for i in range(510):
        zoom = 1.0 + 0.07 * (i / 510.0)
        fr = zoom_frame(img_blessing, zoom, target_w, target_h, cx=0.5, cy=0.50)
        writer.write(fr)
        
    # -------------------------------------------------------------
    # 4. FINAL PEACEFUL OUTRO (Audio 72.0s..80.96s = 269 frames)
    # "Khoob aage badhna meri laadli, tera dada hamesha tujhe apna aashirwad deta rahega..."
    # -------------------------------------------------------------
    print("4. Writing Final Outro (Audio 72s..80.96s = 269 frames)...", flush=True)
    for i in range(269):
        zoom = 1.04 - 0.04 * (i / 269.0)
        fr = zoom_frame(img_final_peace, zoom, target_w, target_h, cx=0.5, cy=0.48)
        # Gentle fade to black over the last 30 frames
        if i >= 239:
            alpha = (269 - i) / 30.0
            fr = (fr * alpha).astype(np.uint8)
        writer.write(fr)
        
    writer.release()
    print(f"Master silent video stream written to {temp_nosound}", flush=True)
    
    # -------------------------------------------------------------
    # 5. MULTIPLEX AUDIO WITH EXACT 4.500s DELAY
    # -------------------------------------------------------------
    print("\n--- Multiplexing Audio with FFmpeg (4.5s Silent Opening Delay) ---", flush=True)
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
    print(f"PERFECT MASTER VIDEO GENERATED in {total_time:.1f}s ({total_time/60:.2f} mins)!", flush=True)
    print(f"Output File: {final_output}", flush=True)
    print(f"Total Frames: {final_frames}, FPS: {final_fps}, Duration: {final_dur:.2f}s", flush=True)
    print(f"Opening: 4.5s silent stairs descent", flush=True)
    print(f"Audio Start: Exactly at 4.500s with perfect lip-sync", flush=True)
    print(f"==========================================", flush=True)

if __name__ == '__main__':
    main()
