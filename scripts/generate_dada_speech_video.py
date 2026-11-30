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
    print("=== Generating Master Lip-Synced Speaking Footage for Grandfather ===")
    t_start = time.time()
    
    ref_video_path = os.path.abspath("C:/Users/saksh/.gemini/antigravity/brain/05e0d1aa-a6c1-4cae-b5f5-774ae5147bf0/.user_uploaded/media_1795517533119_0a509fb5.mp4")
    audio_path = os.path.abspath("public/audio/garima_deeksha_audio.mp3")
    dada_photo_path = os.path.abspath("public/images/deeksha/dada_ji.jpg")
    
    os.makedirs("out/revised_assets", exist_ok=True)
    temp_nosound = os.path.abspath("out/revised_assets/temp_dada_nosound.mp4")
    out_master_video = os.path.abspath("out/revised_assets/dada_speech_master.mp4")
    
    # 1. Load Audio & Compute Mel Spectrogram
    print("1. Computing accurate mel spectrogram from audio start (0:00)...")
    wav = audio.load_wav(audio_path, sr=16000)
    mel = audio.melspectrogram(wav)
    print(f"Audio loaded: {len(wav)/16000:.2f}s, mel shape: {mel.shape}")
    
    # 2. Load Models
    providers = ['DmlExecutionProvider', 'CPUExecutionProvider']
    print("2. Loading FaceAnalysis & Inswapper & Wav2Lip-GAN models...")
    app = FaceAnalysis(name='buffalo_l', providers=providers)
    app.prepare(ctx_id=0, det_size=(640, 640))
    
    swapper_path = os.path.abspath("models/inswapper_128.onnx")
    swapper = insightface.model_zoo.get_model(swapper_path, download=False, providers=providers)
    
    w2l_path = os.path.abspath("tools/wav2lip-onnx-HQ/checkpoints/wav2lip_gan.onnx")
    sess_w2l = onnxruntime.InferenceSession(w2l_path, providers=providers)
    
    # Source face embedding
    dada_img = cv2.imread(dada_photo_path)
    dada_face = app.get(dada_img)[0]
    print("Dada ji face embedding loaded successfully.")
    
    # 3. Read stage frames (720 to 1531) from reference video
    print("3. Caching unique stage speaking frames (720..1531)...")
    cap = cv2.VideoCapture(ref_video_path)
    fps = cap.get(cv2.CAP_PROP_FPS)
    width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    
    stage_frames = {}
    cap.set(cv2.CAP_PROP_POS_FRAMES, 720)
    for idx in range(720, 1532):
        ret, frame = cap.read()
        if not ret: break
        # Swap Dada face immediately
        faces = app.get(frame)
        if faces:
            faces = sorted(faces, key=lambda f: (f.bbox[2]-f.bbox[0])*(f.bbox[3]-f.bbox[1]), reverse=True)
            res = swapper.get(frame, faces[0], dada_face, paste_back=True)
            stage_frames[idx] = res
        else:
            stage_frames[idx] = frame
    cap.release()
    print(f"Cached {len(stage_frames)} face-swapped stage frames.")
    
    # Target frames = 2429 frames (80.966 seconds @ 30 fps)
    TOTAL_FRAMES = 2429
    
    # Construct sequence of frame indices from stage_frames:
    # 720..1403 (684 frames)
    # Loop 891..1403 (513 frames) x 3
    # 891..rest to reach TOTAL_FRAMES
    indices = []
    # Block 1
    indices.extend(range(720, 1404))
    # Block 2
    indices.extend(range(891, 1404))
    # Block 3
    indices.extend(range(891, 1404))
    # Block 4
    indices.extend(range(891, 1404))
    indices = indices[:TOTAL_FRAMES]
    while len(indices) < TOTAL_FRAMES:
        indices.append(891 + (len(indices) % 513))
        
    print(f"Constructed continuous stage timeline: {len(indices)} frames.")
    
    # 4. Setup VideoWriter & Lip-Sync in Batches
    fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    writer = cv2.VideoWriter(temp_nosound, fourcc, fps, (width, height))
    
    BATCH_SIZE = 16
    prev_bbox = None
    ALPHA = 0.65
    
    frame_buf = []
    crop_info_buf = []
    
    def process_w2l_batch(frames, crops_info):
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
                
                blended = (pred_orig * mask + crop * (1.0 - mask)).astype(np.uint8)
                frames[val_i][y1:y2, x1:x2] = blended
                
        for fr in frames:
            writer.write(fr)
            
    print("4. Applying Wav2Lip-GAN audio-driven lip sync from speech start...")
    t_prev = time.time()
    
    for f_idx in range(TOTAL_FRAMES):
        src_idx = indices[f_idx]
        frame = stage_frames[src_idx].copy()
        
        faces = app.get(frame)
        crop_data = None
        if faces:
            faces = sorted(faces, key=lambda f: (f.bbox[2]-f.bbox[0])*(f.bbox[3]-f.bbox[1]), reverse=True)
            raw_bbox = faces[0].bbox
            if prev_bbox is None:
                smooth_bbox = raw_bbox
            else:
                smooth_bbox = ALPHA * prev_bbox + (1.0 - ALPHA) * raw_bbox
            prev_bbox = smooth_bbox
            
            pad_x = int((smooth_bbox[2] - smooth_bbox[0]) * 0.1)
            pad_y = int((smooth_bbox[3] - smooth_bbox[1]) * 0.1)
            x1 = max(0, int(smooth_bbox[0]) - pad_x)
            y1 = max(0, int(smooth_bbox[1]) - pad_y)
            x2 = min(width, int(smooth_bbox[2]) + pad_x)
            y2 = min(height, int(smooth_bbox[3]) + pad_y)
            if x2 > x1 and y2 > y1:
                crop_data = (x1, y1, x2, y2, frame[y1:y2, x1:x2].copy())
        elif prev_bbox is not None:
            pad_x = int((prev_bbox[2] - prev_bbox[0]) * 0.1)
            pad_y = int((prev_bbox[3] - prev_bbox[1]) * 0.1)
            x1 = max(0, int(prev_bbox[0]) - pad_x)
            y1 = max(0, int(prev_bbox[1]) - pad_y)
            x2 = min(width, int(prev_bbox[2]) + pad_x)
            y2 = min(height, int(prev_bbox[3]) + pad_y)
            if x2 > x1 and y2 > y1:
                crop_data = (x1, y1, x2, y2, frame[y1:y2, x1:x2].copy())
                
        frame_buf.append(frame)
        crop_info_buf.append((f_idx, crop_data))
        
        if len(frame_buf) == BATCH_SIZE:
            process_w2l_batch(frame_buf, crop_info_buf)
            frame_buf, crop_info_buf = [], []
            
        if (f_idx + 1) % 200 == 0 or f_idx == TOTAL_FRAMES - 1:
            t_now = time.time()
            elapsed = t_now - t_prev
            spd = 200.0 / elapsed if elapsed > 0 else 0
            pct = ((f_idx + 1) / TOTAL_FRAMES) * 100
            print(f"Lip-synced frame {f_idx + 1}/{TOTAL_FRAMES} ({pct:.1f}%) | Speed: {spd:.1f} fps")
            t_prev = t_now
            
    if frame_buf:
        process_w2l_batch(frame_buf, crop_info_buf)
        
    writer.release()
    print("Saved temp video.")
    
    # 5. FFmpeg Remux with exact audio
    print("5. Remuxing with speech audio using FFmpeg...")
    ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
    cmd = [
        ffmpeg_exe, "-y",
        "-i", temp_nosound,
        "-i", audio_path,
        "-c:v", "libx264",
        "-preset", "fast",
        "-crf", "18",
        "-pix_fmt", "yuv420p",
        "-c:a", "aac",
        "-b:a", "192k",
        "-shortest",
        out_master_video
    ]
    subprocess.run(cmd, check=True)
    if os.path.exists(temp_nosound):
        os.remove(temp_nosound)
        
    print(f"Master Dada speaking video ready: {out_master_video} ({time.time()-t_start:.1f}s)")

if __name__ == '__main__':
    main()
