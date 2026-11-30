import os
import sys
import time
import cv2
import numpy as np
import onnxruntime
import subprocess
import imageio_ffmpeg

sys.path.append(os.path.abspath("tools/wav2lip-onnx-HQ"))
import audio

import insightface
from insightface.app import FaceAnalysis

def main():
    print("=== Generating 100% Real Live-Action Master Video ===", flush=True)
    t_start = time.time()
    
    target_w, target_h = 720, 1280
    fps = 30.0
    
    ref_video_path = os.path.abspath("C:/Users/saksh/.gemini/antigravity/brain/05e0d1aa-a6c1-4cae-b5f5-774ae5147bf0/.user_uploaded/media_1795517533119_0a509fb5.mp4")
    audio_path = os.path.abspath("public/audio/garima_deeksha_audio.mp3")
    
    temp_nosound = os.path.abspath("out/revised_assets/live_action_nosound.mp4")
    final_output = os.path.abspath("out/Garima_Deeksha_Revised_Master.mp4")
    os.makedirs("out/revised_assets", exist_ok=True)
    
    # 1. Setup Face Models
    print("1. Loading FaceAnalysis & Inswapper...", flush=True)
    providers = ['DmlExecutionProvider', 'CPUExecutionProvider']
    app = FaceAnalysis(name='buffalo_l', providers=providers)
    app.prepare(ctx_id=0, det_size=(640, 640))
    swapper = insightface.model_zoo.get_model('models/inswapper_128.onnx', download=False, providers=providers)
    
    src_dada = cv2.imread('C:/Users/saksh/.gemini/antigravity/brain/05e0d1aa-a6c1-4cae-b5f5-774ae5147bf0/.user_uploaded/media_1795784504337_e4c9dd9b.jpg')
    dada_face = app.get(src_dada)[0]
    
    src_garima = cv2.imread('public/images/deeksha/garima.jpg')
    garima_face = app.get(src_garima)[0]
    
    # 2. Setup Wav2Lip
    print("2. Loading Wav2Lip GAN...", flush=True)
    w2l_path = 'tools/wav2lip-onnx-HQ/checkpoints/wav2lip_gan.onnx'
    sess_w2l = onnxruntime.InferenceSession(w2l_path, providers=providers)
    
    wav = audio.load_wav(audio_path, sr=16000)
    mel = audio.melspectrogram(wav)
    
    writer = cv2.VideoWriter(temp_nosound, cv2.VideoWriter_fourcc(*'mp4v'), fps, (target_w, target_h))
    total_written = 0
    
    # Helper to swap Uncle's face
    def swap_face(fr):
        faces = app.get(fr)
        if faces:
            tf = max(faces, key=lambda f: (f.bbox[2]-f.bbox[0])*(f.bbox[3]-f.bbox[1]))
            return swapper.get(fr, tf, dada_face, paste_back=True)
        return fr

    # -------------------------------------------------------------------------
    # PART 1: STAIRS DESCENT IN REAL LIVE-ACTION (0.0s - 7.0s = 210 frames)
    # He actually walks down the stairs with real legs, real stepping motion!
    # Silent opening (audio starts after arrival).
    # -------------------------------------------------------------------------
    print("\n--- Part 1: Real Live-Action Stairs Descent (210 frames ~ 7.0s) ---", flush=True)
    cap = cv2.VideoCapture(ref_video_path)
    
    # 0.0s - 2.0s (60 frames): Gates opening in clouds
    cap.set(cv2.CAP_PROP_POS_FRAMES, 0)
    for _ in range(60):
        ret, fr = cap.read()
        if not ret: break
        if fr.shape[:2] != (target_h, target_w):
            fr = cv2.resize(fr, (target_w, target_h))
        writer.write(fr)
        total_written += 1
        
    # 2.0s - 7.0s (150 frames): Real live video of Uncle walking down stairs
    cap.set(cv2.CAP_PROP_POS_FRAMES, 240)
    stairs_raw = []
    for _ in range(150):
        ret, fr = cap.read()
        if not ret: break
        if fr.shape[:2] != (target_h, target_w):
            fr = cv2.resize(fr, (target_w, target_h))
        stairs_raw.append(fr)
        
    for idx, fr in enumerate(stairs_raw):
        swapped = swap_face(fr)
        writer.write(swapped)
        total_written += 1
        if (idx + 1) % 50 == 0:
            print(f"Swapped stairs frames: {idx + 1}/150", flush=True)
            
    print(f"Part 1 complete: {total_written} frames.", flush=True)

    # -------------------------------------------------------------------------
    # PART 2: REAL LIVE-ACTION SPEAKING (7.0s - 55.33s = 1450 frames = 48.33s)
    # Real human body language: arms gesturing, shoulders breathing, neck & head moving!
    # Dada ji's face swapped + Wav2Lip GAN lip sync on every spoken word!
    # -------------------------------------------------------------------------
    print("\n--- Part 2: Real Live-Action Speaking with Body Language & Lip Sync (1450 frames) ---", flush=True)
    # Extract clean stage frames where he gestures naturally (frames 720..1180 = 460 unique frames)
    cap.set(cv2.CAP_PROP_POS_FRAMES, 720)
    stage_raw = []
    for _ in range(460):
        ret, fr = cap.read()
        if not ret: break
        if fr.shape[:2] != (target_h, target_w):
            fr = cv2.resize(fr, (target_w, target_h))
        stage_raw.append(fr)
        
    print(f"Read {len(stage_raw)} unique stage frames. Swapping faces...", flush=True)
    stage_swapped = []
    for idx, fr in enumerate(stage_raw):
        swapped = swap_face(fr)
        stage_swapped.append(swapped)
        if (idx + 1) % 100 == 0:
            print(f"Swapped stage frames: {idx + 1}/{len(stage_raw)}", flush=True)
            
    # Loop stage frames smoothly to 1450 frames
    stage_sequence = []
    # Ping-pong or smooth loop
    seq_indices = []
    fwd = True
    cur = 0
    for _ in range(1450):
        seq_indices.append(cur)
        if fwd:
            cur += 1
            if cur >= len(stage_swapped):
                cur = len(stage_swapped) - 2
                fwd = False
        else:
            cur -= 1
            if cur < 0:
                cur = 1
                fwd = True
                
    stage_sequence = [stage_swapped[i].copy() for i in seq_indices]
    
    # Apply Wav2Lip GAN on stage_sequence for Audio 0..1450
    print("Applying Wav2Lip GAN on live speaking footage...", flush=True)
    BATCH_SIZE = 25
    for b_start in range(0, 1450, BATCH_SIZE):
        b_end = min(b_start + BATCH_SIZE, 1450)
        mel_batch, vid_batch, valid_info = [], [], []
        
        for k in range(b_start, b_end):
            fr = stage_sequence[k]
            mel_idx = int(k * 80.0 / fps)
            m_chunk = mel[:, mel_idx : mel_idx + 16]
            if m_chunk.shape[1] < 16:
                m_chunk = np.pad(m_chunk, ((0, 0), (0, 16 - m_chunk.shape[1])), mode='edge')
            m_chunk = np.expand_dims(m_chunk, axis=0)
            
            faces = app.get(fr)
            if faces:
                tf = max(faces, key=lambda f: (f.bbox[2]-f.bbox[0])*(f.bbox[3]-f.bbox[1]))
                bb = tf.bbox.astype(int)
                pad_x = int((bb[2] - bb[0]) * 0.12)
                pad_y = int((bb[3] - bb[1]) * 0.12)
                x1 = max(0, bb[0] - pad_x)
                y1 = max(0, bb[1] - pad_y)
                x2 = min(target_w, bb[2] + pad_x)
                y2 = min(target_h, bb[3] + pad_y)
                
                crop = fr[y1:y2, x1:x2]
                crop_res = cv2.resize(crop, (96, 96)).astype(np.float32) / 255.0
                masked = crop_res.copy()
                masked[48:, :] = 0.0
                vid = np.transpose(np.concatenate([masked, crop_res], axis=2), (2, 0, 1))
                
                mel_batch.append(m_chunk)
                vid_batch.append(vid)
                valid_info.append((k, x1, y1, x2, y2, crop))
                
        if mel_batch:
            m_arr = np.array(mel_batch, dtype=np.float32)
            v_arr = np.array(vid_batch, dtype=np.float32)
            preds = sess_w2l.run(None, {'source': m_arr, 'target': v_arr})[0]
            
            for vi, (k, x1, y1, x2, y2, crop) in enumerate(valid_info):
                pred_face = (np.transpose(preds[vi], (1, 2, 0)) * 255.0).clip(0, 255).astype(np.uint8)
                pred_orig = cv2.resize(pred_face, (x2 - x1, y2 - y1))
                
                mask = np.zeros((y2 - y1, x2 - x1), dtype=np.float32)
                mask[int((y2 - y1) * 0.48):, :] = 1.0
                mask = cv2.GaussianBlur(mask, (19, 19), 0)[:, :, np.newaxis]
                
                blended = (pred_orig * mask + crop * (1.0 - mask)).astype(np.uint8)
                stage_sequence[k][y1:y2, x1:x2] = blended
                
        if b_end % 300 == 0 or b_end == 1450:
            print(f"Lip-synced stage speaking: {b_end}/1450 frames...", flush=True)
            
    for fr in stage_sequence:
        writer.write(fr)
        total_written += 1
        
    print(f"Part 2 complete: {total_written} frames.", flush=True)

    # -------------------------------------------------------------------------
    # PART 3: REAL LIVE-ACTION BLESSING (55.33s - 78.0s = 680 frames = 22.67s)
    # Audio at 55.33s (Audio 48.33s): 'तेरे सिर पर हाथ रखूँ... और प्यार से कहूँ मेरी बच्ची मुझे तुझ पर बहुत गर्व है...'
    # Real live video of Uncle raising hand and gently placing on Garima's head!
    # Garima face swapped, Uncle face swapped, groom cropped out on right!
    # -------------------------------------------------------------------------
    print("\n--- Part 3: Real Live-Action Blessing (680 frames ~ 22.67s) ---", flush=True)
    cap.set(cv2.CAP_PROP_POS_FRAMES, 1500)
    bless_raw = []
    for _ in range(240):
        ret, fr = cap.read()
        if not ret: break
        bless_raw.append(fr)
    cap.release()
    
    print(f"Read {len(bless_raw)} raw blessing frames. Processing faces & crop...", flush=True)
    bless_processed = []
    for fr in bless_raw:
        faces = app.get(fr)
        if len(faces) >= 2:
            faces_sorted = sorted(faces, key=lambda f: f.bbox[0])
            fr = swapper.get(fr, faces_sorted[0], garima_face, paste_back=True)
            fr = swapper.get(fr, faces_sorted[1], dada_face, paste_back=True)
        elif len(faces) == 1:
            fr = swapper.get(fr, faces[0], dada_face, paste_back=True)
            
        # Crop groom on right (x > 480)
        crop_w = 480
        crop_h = int(crop_w * 16 / 9)
        y1 = max(0, min(1280 - crop_h, 80))
        cropped = cv2.resize(fr[y1:y1+crop_h, 0:crop_w], (target_w, target_h))
        bless_processed.append(cropped)
        
    # Smoothly stretch 240 frames to 680 frames for emotional cinematic pacing
    for i in range(680):
        src_i = int(i * (len(bless_processed) - 1) / 679.0)
        writer.write(bless_processed[src_i])
        total_written += 1
        
    print(f"Part 3 complete: {total_written} frames.", flush=True)

    # -------------------------------------------------------------------------
    # PART 4: OUTRO & FINAL BLESSINGS (78.0s - 88.0s = 300 frames = 10.0s)
    # Audio: 'खूब आगे बढ़ना मेरी लाडली... तेरा दादा हमेशा तुझे आशीर्वाद देता रहेगा।'
    # Loving final emotional pose, gentle 2.0s fade to black.
    # -------------------------------------------------------------------------
    print("\n--- Part 4: Final Blessing & Peaceful Fade-Out (300 frames) ---", flush=True)
    for i in range(300):
        fr = bless_processed[-1].copy()
        # Slow gentle zoom
        z = 1.00 + (i / 300.0) * 0.04
        ih, iw, _ = fr.shape
        zw, zh = int(iw / z), int(ih / z)
        cx, cy = int(iw * 0.5), int(ih * 0.45)
        x1, y1 = max(0, min(iw - zw, cx - zw // 2)), max(0, min(ih - zh, cy - zh // 2))
        fr_zoom = cv2.resize(fr[y1:y1+zh, x1:x1+zw], (target_w, target_h))
        
        if i >= 240:
            fade = (300 - i) / 60.0
            fr_zoom = (fr_zoom.astype(np.float32) * fade).astype(np.uint8)
            
        writer.write(fr_zoom)
        total_written += 1
        
    writer.release()
    print(f"\nTotal video frames: {total_written} ({total_written/fps:.2f}s).", flush=True)

    # -------------------------------------------------------------------------
    # MULTIPLEX AUDIO WITH 7.000s DELAY
    # -------------------------------------------------------------------------
    print("\nMultiplexing Audio with FFmpeg (adelay=7000|7000)...", flush=True)
    ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
    cmd = [
        ffmpeg_exe, "-y",
        "-i", temp_nosound,
        "-i", audio_path,
        "-filter_complex", "[1:a]adelay=7000|7000[a]",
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
    
    p = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    if p.returncode != 0:
        print("FFmpeg error:", p.stderr, flush=True)
        sys.exit(1)
        
    print(f"\nSUCCESS! 100% Real Live-Action Video generated at: {final_output}", flush=True)
    print(f"Total time elapsed: {time.time() - t_start:.2f}s", flush=True)

if __name__ == "__main__":
    main()
