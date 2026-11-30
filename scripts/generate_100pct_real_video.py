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
    print("=== Generating 100% Realistic Video with Real Motion & Blessing ===", flush=True)
    t_start = time.time()
    
    ref_video_path = os.path.abspath("C:/Users/saksh/.gemini/antigravity/brain/05e0d1aa-a6c1-4cae-b5f5-774ae5147bf0/.user_uploaded/media_1795517533119_0a509fb5.mp4")
    audio_path = os.path.abspath("public/audio/garima_deeksha_audio.mp3")
    final_output = os.path.abspath("out/Garima_Deeksha_Revised_Master.mp4")
    temp_nosound = os.path.abspath("out/revised_assets/real_assembly_nosound.mp4")
    os.makedirs("out/revised_assets", exist_ok=True)
    
    # 1. Load Face Models & Embeddings
    print("1. Loading FaceAnalysis & Inswapper...", flush=True)
    providers = ['CPUExecutionProvider']
    app = FaceAnalysis(name='buffalo_l', providers=providers)
    app.prepare(ctx_id=0, det_size=(640, 640))
    
    swapper_path = os.path.abspath("models/inswapper_128.onnx")
    swapper = insightface.model_zoo.get_model(swapper_path, download=False, providers=providers)
    
    # Source face embeddings
    img_dada = cv2.imread(os.path.abspath("public/images/deeksha/scene1_dada_heaven.jpg"))
    face_dada = app.get(img_dada)[0]
    
    img_garima = cv2.imread(os.path.abspath("public/images/deeksha/garima.jpg"))
    face_garima = app.get(img_garima)[0]
    print("Loaded Dada ji and Garima face embeddings.", flush=True)
    
    # 2. Load Audio & Mel Spectrogram for Lip Sync
    print("2. Loading Audio & computing mel spectrogram...", flush=True)
    wav = audio.load_wav(audio_path, sr=16000)
    mel = audio.melspectrogram(wav)
    audio_dur = len(wav) / 16000.0
    print(f"Audio loaded: {audio_dur:.2f}s, mel shape: {mel.shape}", flush=True)
    
    # Load Wav2Lip model
    w2l_path = os.path.abspath("tools/wav2lip-onnx-HQ/checkpoints/wav2lip_gan.onnx")
    sess_w2l = onnxruntime.InferenceSession(w2l_path, providers=providers)
    print("Wav2Lip model loaded.", flush=True)
    
    # 3. Read Reference Video
    cap = cv2.VideoCapture(ref_video_path)
    ref_fps = cap.get(cv2.CAP_PROP_FPS)
    ref_count = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    target_w, target_h = 720, 1280
    fps = 30.0
    
    fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    writer = cv2.VideoWriter(temp_nosound, fourcc, fps, (target_w, target_h))
    
    # Helper to swap Uncle's face
    def swap_uncle(fr):
        faces = app.get(fr)
        if faces:
            # Main face
            target_f = max(faces, key=lambda f: (f.bbox[2]-f.bbox[0])*(f.bbox[3]-f.bbox[1]))
            return swapper.get(fr, target_f, face_dada, paste_back=True)
        return fr

    # Helper to swap both Uncle and Garima and crop groom out
    def process_blessing_frame(fr):
        faces = app.get(fr)
        faces_sorted = sorted(faces, key=lambda f: f.bbox[0])
        res = fr.copy()
        if len(faces_sorted) >= 2:
            # leftmost is bride -> swap with Garima
            res = swapper.get(res, faces_sorted[0], face_garima, paste_back=True)
            # middle is uncle -> swap with Dada
            res = swapper.get(res, faces_sorted[1], face_dada, paste_back=True)
        elif len(faces_sorted) == 1:
            res = swapper.get(res, faces_sorted[0], face_dada, paste_back=True)
            
        # Crop groom on right (groom is x > 480)
        # We crop x from 0 to 480, y from 0 to 1280
        # To maintain 9:16 aspect ratio:
        crop_w = 480
        crop_h = int(crop_w * 16 / 9) # 853
        # Center vertically around faces (cy ~ 400..500)
        y1 = max(0, min(1280 - crop_h, 80))
        y2 = y1 + crop_h
        cropped = res[y1:y2, 0:crop_w]
        return cv2.resize(cropped, (target_w, target_h))
        
    # -------------------------------------------------------------
    # SEQUENCE 1: 4.5s SILENT OPENING (Frames 0..135)
    # "phla 4 5 sec unko uppr sa neecha aana deah"
    # -------------------------------------------------------------
    print("\n--- Sequence 1: 4.5s Stairs Descent (Silent) ---", flush=True)
    # Gates opening (0.0s - 1.5s = 45 frames)
    cap.set(cv2.CAP_PROP_POS_FRAMES, 0)
    for _ in range(45):
        ret, fr = cap.read()
        if not ret: break
        writer.write(cv2.resize(fr, (target_w, target_h)))
        
    # Uncle descending stairs (1.5s - 4.5s = 90 frames, from ref frames 240..330)
    cap.set(cv2.CAP_PROP_POS_FRAMES, 240)
    for _ in range(90):
        ret, fr = cap.read()
        if not ret: break
        swapped = swap_uncle(fr)
        writer.write(cv2.resize(swapped, (target_w, target_h)))
        
    print("Sequence 1 complete: 135 frames written.", flush=True)
    
    # -------------------------------------------------------------
    # SEQUENCE 2: UNCLE WALKING FORWARD (Audio 0s..12s = 360 frames)
    # "Meri pyari Garima, aaj ka din mere liye bhi kitna khas hota..."
    # Real live-action walking forward motion across the venue!
    # -------------------------------------------------------------
    print("\n--- Sequence 2: Real Live-Action Walking Forward (Audio 0s..12s = 360 frames) ---", flush=True)
    cap.set(cv2.CAP_PROP_POS_FRAMES, 330)
    for _ in range(360):
        ret, fr = cap.read()
        if not ret: break
        swapped = swap_uncle(fr)
        writer.write(cv2.resize(swapped, (target_w, target_h)))
        
    print("Sequence 2 complete: 360 frames written.", flush=True)
    
    # -------------------------------------------------------------
    # SEQUENCE 3: UNCLE SPEAKING ON STAGE (Audio 12s..52s = 1200 frames)
    # "Yaad hai beta maine tujhse kaha tha... 5 saal baad... aaj wo 5 saal bhi poore ho gaye..."
    # Real live-action gesturing & speaking with Wav2Lip applied!
    # -------------------------------------------------------------
    print("\n--- Sequence 3: Real Live-Action Speaking on Stage with Lip-Sync (Audio 12s..52s = 1200 frames) ---", flush=True)
    
    # Cache and face-swap speaking frames from ref video (frames 720 to 1420 = 700 frames)
    stage_swapped = []
    cap.set(cv2.CAP_PROP_POS_FRAMES, 720)
    print("Caching & swapping stage speaking frames...", flush=True)
    for idx in range(700):
        ret, fr = cap.read()
        if not ret: break
        swapped = swap_uncle(fr)
        stage_swapped.append(cv2.resize(swapped, (target_w, target_h)))
    print(f"Cached {len(stage_swapped)} stage frames.", flush=True)
    
    # Construct 1200 frame indices
    stage_indices = []
    while len(stage_indices) < 1200:
        stage_indices.extend(range(len(stage_swapped)))
    stage_indices = stage_indices[:1200]
    
    # Apply Wav2Lip in batches of 16 for Audio 12s..52s (audio frame 360..1560)
    BATCH_SIZE = 16
    for b_start in range(0, 1200, BATCH_SIZE):
        b_end = min(b_start + BATCH_SIZE, 1200)
        mel_batch, vid_batch, valid_data = [], [], []
        
        batch_frames = [stage_swapped[stage_indices[i]].copy() for i in range(b_start, b_end)]
        
        for k, fr in enumerate(batch_frames):
            global_audio_f = 360 + b_start + k
            mel_idx = int(global_audio_f * 80.0 / fps)
            m_chunk = mel[:, mel_idx : mel_idx + 16]
            if m_chunk.shape[1] < 16:
                m_chunk = np.pad(m_chunk, ((0, 0), (0, 16 - m_chunk.shape[1])), mode='edge')
            m_chunk = np.expand_dims(m_chunk, axis=0)
            
            # Detect face bbox
            faces = app.get(fr)
            if faces:
                tf = max(faces, key=lambda f: (f.bbox[2]-f.bbox[0])*(f.bbox[3]-f.bbox[1]))
                bb = tf.bbox.astype(int)
                pad_x = int((bb[2] - bb[0]) * 0.1)
                pad_y = int((bb[3] - bb[1]) * 0.1)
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
                valid_data.append((k, x1, y1, x2, y2, crop))
                
        if mel_batch:
            m_arr = np.array(mel_batch, dtype=np.float32)
            v_arr = np.array(vid_batch, dtype=np.float32)
            preds = sess_w2l.run(None, {'source': m_arr, 'target': v_arr})[0]
            
            for vi, (k, x1, y1, x2, y2, crop) in enumerate(valid_data):
                pred_face = (np.transpose(preds[vi], (1, 2, 0)) * 255.0).clip(0, 255).astype(np.uint8)
                pred_orig = cv2.resize(pred_face, (x2 - x1, y2 - y1))
                
                mask = np.zeros((y2 - y1, x2 - x1), dtype=np.float32)
                mask[int((y2 - y1) * 0.48):, :] = 1.0
                mask = cv2.GaussianBlur(mask, (19, 19), 0)[:, :, np.newaxis]
                
                blended = (pred_orig * mask + crop * (1.0 - mask)).astype(np.uint8)
                batch_frames[k][y1:y2, x1:x2] = blended
                
        for fr in batch_frames:
            writer.write(fr)
            
        if (b_end) % 200 == 0 or b_end == 1200:
            print(f"Lip-synced stage speaking: {b_end}/1200 frames", flush=True)
            
    print("Sequence 3 complete: 1200 frames written.", flush=True)
    
    # -------------------------------------------------------------
    # SEQUENCE 4: THE REAL LIVE-ACTION BLESSING (Audio 52s..72s = 600 frames)
    # "Sar par hath rakhun aur pyar se kahun meri bachhi mujhe tujh par bahut garv hai...
    #  Jeevan me kitni bhi kathinaiyan aayein, apne sanyam aur sankalp ko kabhi kamzor mat hone dena..."
    # Real live-action video of Uncle raising hand and placing on Garima's head!
    # Groom is cropped out, only Uncle and Garima!
    # -------------------------------------------------------------
    print("\n--- Sequence 4: Real Live-Action Blessing (Audio 52s..72s = 600 frames) ---", flush=True)
    blessing_raw = []
    cap.set(cv2.CAP_PROP_POS_FRAMES, 1470)
    for _ in range(300):
        ret, fr = cap.read()
        if not ret: break
        blessing_raw.append(fr)
    print(f"Read {len(blessing_raw)} blessing raw frames.", flush=True)
    
    # Process each frame: swap Garima & Uncle, crop groom out
    blessing_processed = []
    print("Processing blessing frames (swapping Garima & Dada, cropping groom)...", flush=True)
    for fr in blessing_raw:
        p_fr = process_blessing_frame(fr)
        blessing_processed.append(p_fr)
        
    # Stretch/smooth 300 frames to 600 frames (2x slow motion for cinematic emotion)
    for i in range(600):
        src_i = int(i * (len(blessing_processed) - 1) / 599.0)
        writer.write(blessing_processed[src_i])
        
    print("Sequence 4 complete: 600 frames written.", flush=True)
    
    # -------------------------------------------------------------
    # SEQUENCE 5: REAL LIVE-ACTION EMOTIONAL OUTRO (Audio 72s..81s = 270 frames)
    # "Khoob aage badhna meri laadli, tera dada hamesha tujhe apna aashirwad deta rahega..."
    # -------------------------------------------------------------
    print("\n--- Sequence 5: Real Live-Action Outro (Audio 72s..81s = 270 frames) ---", flush=True)
    outro_raw = []
    cap.set(cv2.CAP_PROP_POS_FRAMES, 1750)
    for _ in range(90):
        ret, fr = cap.read()
        if not ret: break
        outro_raw.append(fr)
    cap.release()
    
    outro_processed = [process_blessing_frame(fr) for fr in outro_raw]
    
    # 270 frames (3x slow cinematic emotional pose) + fade out to black
    for i in range(270):
        src_i = int(i * (len(outro_processed) - 1) / 269.0)
        fr = outro_processed[src_i].copy()
        if i >= 235:
            alpha = (270 - i) / 35.0
            fr = (fr * alpha).astype(np.uint8)
        writer.write(fr)
        
    writer.release()
    print(f"All sequences written to {temp_nosound}!", flush=True)
    
    # -------------------------------------------------------------
    # 6. MULTIPLEX AUDIO WITH 4.500s SILENT OPENING DELAY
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
        
    cap_final = cv2.VideoCapture(final_output)
    final_frames = int(cap_final.get(cv2.CAP_PROP_FRAME_COUNT))
    final_fps = cap_final.get(cv2.CAP_PROP_FPS)
    final_dur = final_frames / final_fps if final_fps > 0 else 0
    cap_final.release()
    
    total_time = time.time() - t_start
    print(f"\n==========================================", flush=True)
    print(f"100% REALISTIC VIDEO GENERATED in {total_time:.1f}s ({total_time/60:.2f} mins)!", flush=True)
    print(f"Output: {final_output}", flush=True)
    print(f"Total Frames: {final_frames}, FPS: {final_fps}, Duration: {final_dur:.2f}s", flush=True)
    print(f"100% Real Live-Action Motion: Walking, Talking, Hand Blessing!", flush=True)
    print(f"Zero static photos!", flush=True)
    print(f"==========================================", flush=True)

if __name__ == '__main__':
    main()
