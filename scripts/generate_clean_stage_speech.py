import os
import sys
import time
import cv2
import numpy as np
import onnxruntime
import imageio_ffmpeg

sys.path.append(os.path.abspath("tools/wav2lip-onnx-HQ"))
import audio

import insightface
from insightface.app import FaceAnalysis

def main():
    print("=== Generating Clean Stage Speech Video (No Repeated Hand Folds + DirectML Wav2Lip) ===", flush=True)
    t_start = time.time()
    
    real_video_path = os.path.abspath("out/Garima_Deeksha_Realistic_Video.mp4")
    audio_path = os.path.abspath("public/audio/garima_deeksha_audio.mp3")
    out_speech_path = os.path.abspath("out/revised_assets/clean_stage_speech_w2l.mp4")
    os.makedirs("out/revised_assets", exist_ok=True)
    
    # 1. Load Audio and compute Mel Spectrogram for first 48.3 seconds (1450 frames @ 30fps)
    SPEECH_FRAMES = 1450
    fps = 30.0
    
    print("1. Loading audio for 48.3s of speech...")
    wav = audio.load_wav(audio_path, sr=16000)
    mel = audio.melspectrogram(wav)
    print(f"Audio loaded: {len(wav)/16000:.2f}s, mel shape: {mel.shape}")
    
    # 2. Models
    providers = ['DmlExecutionProvider', 'CPUExecutionProvider']
    print("2. Loading FaceAnalysis & Wav2Lip GAN with DirectML...")
    app = FaceAnalysis(name='buffalo_l', providers=providers)
    app.prepare(ctx_id=0, det_size=(640, 640))
    
    w2l_path = os.path.abspath("tools/wav2lip-onnx-HQ/checkpoints/wav2lip_gan.onnx")
    sess_w2l = onnxruntime.InferenceSession(w2l_path, providers=providers)
    print("Models loaded successfully.")
    
    # 3. Read Clean Stage Speaking Frames (720..1180) from real_video_path
    # In these frames, Uncle has his face swapped AND his hands are gesturing naturally without folding!
    print("3. Reading clean stage frames (720..1180)...")
    cap = cv2.VideoCapture(real_video_path)
    cap.set(cv2.CAP_PROP_POS_FRAMES, 720)
    
    clean_pool = []
    for f in range(720, 1180):
        ret, fr = cap.read()
        if not ret: break
        clean_pool.append(fr)
    cap.release()
    print(f"Loaded {len(clean_pool)} clean stage frames.")
    
    # Build oscillating sequence of 1450 frames (forward and backward smoothly)
    # Forward: 0..459, Backward: 458..1, Forward: 0..459, etc.
    indices = []
    pool_len = len(clean_pool)
    forward = True
    idx = 0
    while len(indices) < SPEECH_FRAMES:
        indices.append(idx)
        if forward:
            idx += 1
            if idx >= pool_len:
                idx = pool_len - 2
                forward = False
        else:
            idx -= 1
            if idx < 0:
                idx = 1
                forward = True
                
    print(f"Constructed continuous speaking sequence: {len(indices)} frames.")
    
    # 4. Process Wav2Lip on each frame
    fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    writer = cv2.VideoWriter(out_speech_path, fourcc, fps, (720, 1280))
    
    BATCH_SIZE = 16
    prev_bbox = None
    ALPHA = 0.65
    
    frame_buf = []
    crop_info_buf = []
    
    def process_batch(frames, crops_info):
        mel_batch, vid_batch, valid_idx = [], [], []
        for idx, (f_idx, crop_data) in enumerate(crops_info):
            if crop_data is None: continue
            x1, y1, x2, y2, crop = crop_data
            
            mel_idx = int(f_idx * 80.0 / fps)
            m_chunk = mel[:, mel_idx : mel_idx + 16]
            if m_chunk.shape[1] < 16:
                m_chunk = np.pad(m_chunk, ((0, 0), (0, 16 - m_chunk.shape[1])), mode='edge')
            m_chunk = np.expand_dims(m_chunk, axis=0)
            
            crop_res = cv2.resize(crop, (96, 96)).astype(np.float32) / 255.0
            masked = crop_res.copy()
            masked[48:, :] = 0.0
            vid = np.transpose(np.concatenate([masked, crop_res], axis=2), (2, 0, 1))
            
            mel_batch.append(m_chunk)
            vid_batch.append(vid)
            valid_idx.append(idx)
            
        if mel_batch:
            m_arr = np.array(mel_batch, dtype=np.float32)
            v_arr = np.array(vid_batch, dtype=np.float32)
            preds = sess_w2l.run(None, {'source': m_arr, 'target': v_arr})[0]
            
            for k, val_i in enumerate(valid_idx):
                f_idx, (x1, y1, x2, y2, crop) = crops_info[val_i]
                pred_face = (np.transpose(preds[k], (1, 2, 0)) * 255.0).clip(0, 255).astype(np.uint8)
                pred_orig = cv2.resize(pred_face, (x2 - x1, y2 - y1))
                
                mask = np.zeros((y2 - y1, x2 - x1), dtype=np.float32)
                mask[int((y2 - y1) * 0.48):, :] = 1.0
                mask = cv2.GaussianBlur(mask, (19, 19), 0)[:, :, np.newaxis]
                
                orig_face = frames[val_i][y1:y2, x1:x2]
                blended = (pred_orig.astype(np.float32) * mask + orig_face.astype(np.float32) * (1.0 - mask)).astype(np.uint8)
                frames[val_i][y1:y2, x1:x2] = blended
                
        for fr in frames:
            writer.write(fr)
            
    print("4. Running DirectML Wav2Lip on speaking sequence...")
    t_prev = time.time()
    for f_idx in range(SPEECH_FRAMES):
        pool_idx = indices[f_idx]
        frame = clean_pool[pool_idx].copy()
        
        # Face detect
        faces = app.get(frame)
        crop_data = None
        if faces:
            target = max(faces, key=lambda f: (f.bbox[2]-f.bbox[0])*(f.bbox[3]-f.bbox[1]))
            b = target.bbox
            if prev_bbox is None:
                prev_bbox = b
            else:
                prev_bbox = ALPHA * b + (1 - ALPHA) * prev_bbox
            bx1, by1, bx2, by2 = [int(v) for v in prev_bbox]
            
            pad_w = int((bx2 - bx1) * 0.15)
            pad_h = int((by2 - by1) * 0.15)
            x1 = max(0, bx1 - pad_w)
            y1 = max(0, by1 - pad_h)
            x2 = min(720, bx2 + pad_w)
            y2 = min(1280, by2 + pad_h)
            
            crop = frame[y1:y2, x1:x2]
            if crop.size > 0:
                crop_data = (x1, y1, x2, y2, crop)
        elif prev_bbox is not None:
            bx1, by1, bx2, by2 = [int(v) for v in prev_bbox]
            pad_w = int((bx2 - bx1) * 0.15)
            pad_h = int((by2 - by1) * 0.15)
            x1 = max(0, bx1 - pad_w)
            y1 = max(0, by1 - pad_h)
            x2 = min(720, bx2 + pad_w)
            y2 = min(1280, by2 + pad_h)
            crop = frame[y1:y2, x1:x2]
            if crop.size > 0:
                crop_data = (x1, y1, x2, y2, crop)
                
        frame_buf.append(frame)
        crop_info_buf.append((f_idx, crop_data))
        
        if len(frame_buf) >= BATCH_SIZE:
            process_batch(frame_buf, crop_info_buf)
            frame_buf = []
            crop_info_buf = []
            
        if (f_idx + 1) % 150 == 0 or f_idx == SPEECH_FRAMES - 1:
            t_now = time.time()
            elapsed = t_now - t_prev
            fps_proc = 150.0 / elapsed if elapsed > 0 else 0
            print(f"Processed frame {f_idx + 1}/{SPEECH_FRAMES} ({(f_idx+1)/SPEECH_FRAMES*100:.1f}%) | Speed: {fps_proc:.1f} fps", flush=True)
            t_prev = t_now
            
    if frame_buf:
        process_batch(frame_buf, crop_info_buf)
        
    writer.release()
    print(f"\nSaved clean speech video to: {out_speech_path}")
    print(f"Total time elapsed: {time.time() - t_start:.2f}s")

if __name__ == "__main__":
    main()
