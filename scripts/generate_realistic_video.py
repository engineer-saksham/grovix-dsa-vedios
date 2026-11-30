import os
import sys
import time
import shutil
import cv2
import numpy as np
import insightface
from insightface.app import FaceAnalysis
import subprocess
import imageio_ffmpeg

def main():
    print("=== Starting Realistic Video Generation Pipeline (Stream Mode) ===")
    t_start = time.time()
    
    # Paths
    base_dir = os.path.abspath(".")
    ref_video_path = os.path.abspath("C:/Users/saksh/.gemini/antigravity/brain/05e0d1aa-a6c1-4cae-b5f5-774ae5147bf0/.user_uploaded/media_1795517533119_0a509fb5.mp4")
    audio_path = os.path.abspath("public/audio/garima_deeksha_audio.mp3")
    dada_path = os.path.abspath("public/images/deeksha/dada_ji.jpg")
    garima_path = os.path.abspath("public/images/deeksha/garima.jpg")
    
    out_dir = os.path.abspath("out")
    os.makedirs(out_dir, exist_ok=True)
    loop_cache_dir = os.path.join(out_dir, "loop_cache")
    if os.path.exists(loop_cache_dir):
        shutil.rmtree(loop_cache_dir)
    os.makedirs(loop_cache_dir, exist_ok=True)
    
    temp_video_path = os.path.join(out_dir, "temp_video_nosound.mp4")
    final_video_path = os.path.join(out_dir, "Garima_Deeksha_Realistic_Video.mp4")
    
    # Initialize Face Models
    print("Loading InsightFace Buffalo_L & Inswapper models with DirectML...")
    providers = ['DmlExecutionProvider', 'CPUExecutionProvider']
    app = FaceAnalysis(name='buffalo_l', providers=providers)
    app.prepare(ctx_id=0, det_size=(640, 640))
    
    model_path = os.path.abspath("models/inswapper_128.onnx")
    swapper = insightface.model_zoo.get_model(model_path, download=False, providers=providers)
    
    # Load source face embeddings
    dada_img = cv2.imread(dada_path)
    dada_faces = app.get(dada_img)
    if not dada_faces:
        raise RuntimeError("Could not detect Dada ji face in image!")
    dada_face = dada_faces[0]
    print(f"Dada ji face loaded: bbox={dada_face.bbox}")
    
    garima_img = cv2.imread(garima_path)
    garima_faces = app.get(garima_img)
    if not garima_faces:
        raise RuntimeError("Could not detect Garima face in image!")
    garima_face = garima_faces[0]
    print(f"Garima face loaded: bbox={garima_face.bbox}")
    
    # Open reference video
    cap = cv2.VideoCapture(ref_video_path)
    fps = cap.get(cv2.CAP_PROP_FPS)
    total_ref_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    print(f"Reference video: {width}x{height} @ {fps} fps, {total_ref_frames} frames ({total_ref_frames/fps:.2f}s)")
    
    # Setup Video Writer (OpenCV)
    fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    writer = cv2.VideoWriter(temp_video_path, fourcc, fps, (width, height))
    
    last_known_dada_face = None
    
    def process_frame(frame_idx, frame):
        nonlocal last_known_dada_face
        # Scene 1: 0..239 (Heavenly Opening - stairs & divine light)
        if frame_idx < 240:
            return frame
        
        # Scene 2: 240..719 (Walking down stairs from heaven)
        # Scene 3: 720..1531 (Stage speaking & gesturing)
        elif frame_idx < 1532:
            faces = app.get(frame)
            if faces:
                faces = sorted(faces, key=lambda f: (f.bbox[2]-f.bbox[0]) * (f.bbox[3]-f.bbox[1]), reverse=True)
                target = faces[0]
                last_known_dada_face = target
                res = swapper.get(frame, target, dada_face, paste_back=True)
                return res
            elif last_known_dada_face is not None:
                try:
                    res = swapper.get(frame, last_known_dada_face, dada_face, paste_back=True)
                    return res
                except Exception:
                    return frame
            return frame
            
        # Scene 4: 1532..1771 (Blessing Scene)
        elif frame_idx < 1772:
            faces = app.get(frame)
            if not faces:
                return frame
            res = frame.copy()
            for f in faces:
                cx = (f.bbox[0] + f.bbox[2]) / 2
                cy = (f.bbox[1] + f.bbox[3]) / 2
                # Left side / kneeling: Garima (bride)
                if cx < 280:
                    res = swapper.get(res, f, garima_face, paste_back=True)
                # Middle / standing: Dada ji (grandfather blessing)
                elif 280 <= cx <= 460 and cy < 500:
                    res = swapper.get(res, f, dada_face, paste_back=True)
                # Right side: groom (untouched)
            return res
            
        # Scene 5: 1772..1915 (Spiritual ascension / Outro)
        else:
            return frame

    print("\n--- Streaming, Processing, and Assembling Master Timeline ---")
    total_written = 0
    t_prev = time.time()
    
    # Read loop points
    LOOP_START = 891
    LOOP_END = 1404  # 513 frames to repeat
    CROSS_LEN = 10
    
    first_loop_frames_cache = []  # will store frames 891..900 for crossfade
    
    for frame_idx in range(total_ref_frames):
        ret, frame = cap.read()
        if not ret:
            break
            
        swapped = process_frame(frame_idx, frame)
        
        # Save to loop cache if inside the loop window (891..1403)
        if LOOP_START <= frame_idx < LOOP_END:
            cache_file = os.path.join(loop_cache_dir, f"frame_{frame_idx:04d}.jpg")
            cv2.imwrite(cache_file, swapped)
            if frame_idx < LOOP_START + CROSS_LEN:
                first_loop_frames_cache.append(swapped.copy())
                
        # Write current frame to stream
        writer.write(swapped)
        total_written += 1
        
        # If we just reached frame 1403, we perform the seamless loop insertion!
        if frame_idx == LOOP_END - 1:
            print(f"Reached loop point at frame {frame_idx}. Inserting seamless speech extension (+513 frames)...")
            
            # Cross-fade last 10 frames of loop with first 10 frames of loop
            # Read back from cache and write to stream
            for loop_f in range(LOOP_START, LOOP_END):
                cache_file = os.path.join(loop_cache_dir, f"frame_{loop_f:04d}.jpg")
                loop_img = cv2.imread(cache_file)
                if loop_f < LOOP_START + CROSS_LEN and len(first_loop_frames_cache) >= CROSS_LEN:
                    # Blend with current frame for buttery-smooth transition
                    alpha = (loop_f - LOOP_START + 1) / float(CROSS_LEN + 1)
                    # use the last swapped frame as base
                    loop_img = cv2.addWeighted(swapped, 1.0 - alpha, loop_img, alpha, 0)
                writer.write(loop_img)
                total_written += 1
                
        if (frame_idx + 1) % 100 == 0 or frame_idx == total_ref_frames - 1:
            t_now = time.time()
            elapsed = t_now - t_prev
            fps_proc = 100.0 / elapsed if elapsed > 0 else 0
            pct = ((frame_idx + 1) / total_ref_frames) * 100
            print(f"Processed input frame {frame_idx + 1}/{total_ref_frames} ({pct:.1f}%) | Total written: {total_written} | Speed: {fps_proc:.1f} fps")
            t_prev = t_now

    cap.release()
    writer.release()
    print(f"\nAll {total_written} master frames written to {temp_video_path}")
    
    # Clean up loop cache
    if os.path.exists(loop_cache_dir):
        shutil.rmtree(loop_cache_dir)
        
    print("\n--- Multiplexing Audio with FFmpeg ---")
    ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
    
    cmd = [
        ffmpeg_exe, "-y",
        "-i", temp_video_path,
        "-i", audio_path,
        "-c:v", "libx264",
        "-preset", "fast",
        "-crf", "18",
        "-pix_fmt", "yuv420p",
        "-c:a", "aac",
        "-b:a", "192k",
        "-shortest",
        final_video_path
    ]
    print("Executing FFmpeg command:", " ".join(cmd))
    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    if res.returncode != 0:
        print("FFmpeg stderr:", res.stderr)
        raise RuntimeError("FFmpeg multiplexing failed!")
        
    # Verify final video
    cap_final = cv2.VideoCapture(final_video_path)
    f_count = int(cap_final.get(cv2.CAP_PROP_FRAME_COUNT))
    f_fps = cap_final.get(cv2.CAP_PROP_FPS)
    f_dur = f_count / f_fps if f_fps > 0 else 0
    cap_final.release()
    
    total_time = time.time() - t_start
    print(f"\n==========================================")
    print(f"SUCCESS! Video generated in {total_time:.1f}s ({total_time/60:.2f} mins)")
    print(f"Output File: {final_video_path}")
    print(f"Total Frames: {f_count}, FPS: {f_fps}, Duration: {f_dur:.2f}s")
    print(f"==========================================")
    
if __name__ == '__main__':
    main()
