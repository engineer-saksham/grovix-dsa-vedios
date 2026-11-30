import os
import sys
import time
import cv2
import numpy as np
import onnxruntime
import soundfile as sf
import subprocess
import imageio_ffmpeg

sys.path.append(os.path.abspath("tools/wav2lip-onnx-HQ"))
import audio

import insightface
from insightface.app import FaceAnalysis

def main():
    print("=== Starting Audio-Driven Lip-Sync Pipeline (Wav2Lip-GAN) ===")
    t_start = time.time()
    
    # Paths
    base_dir = os.path.abspath(".")
    input_video = os.path.abspath("out/Garima_Deeksha_Realistic_Video.mp4")
    audio_path = os.path.abspath("public/audio/garima_deeksha_audio.mp3")
    output_video = os.path.abspath("out/Garima_Deeksha_Realistic_LipSynced.mp4")
    temp_nosound = os.path.abspath("out/temp_lipsync_nosound.mp4")
    
    # 1. Load Audio and compute Mel Spectrogram
    print("Loading audio and extracting high-fidelity mel spectrogram...")
    wav = audio.load_wav(audio_path, sr=16000)
    mel = audio.melspectrogram(wav)
    total_mel_steps = mel.shape[1]
    print(f"Audio loaded: {len(wav)} samples ({len(wav)/16000:.2f}s), {total_mel_steps} mel frames")
    
    # 2. Load Models with DirectML (GPU accelerated)
    providers = ['DmlExecutionProvider', 'CPUExecutionProvider']
    print(f"Loading Wav2Lip GAN model with providers: {providers}")
    w2l_model_path = os.path.abspath("tools/wav2lip-onnx-HQ/checkpoints/wav2lip_gan.onnx")
    sess = onnxruntime.InferenceSession(w2l_model_path, providers=providers)
    
    print("Loading InsightFace detector for stable facial tracking...")
    app = FaceAnalysis(name='buffalo_l', providers=providers)
    app.prepare(ctx_id=0, det_size=(640, 640))
    
    # 3. Open Video
    cap = cv2.VideoCapture(input_video)
    fps = cap.get(cv2.CAP_PROP_FPS)
    total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    print(f"Input video: {width}x{height} @ {fps} fps, {total_frames} frames ({total_frames/fps:.2f}s)")
    
    fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    writer = cv2.VideoWriter(temp_nosound, fourcc, fps, (width, height))
    
    # Face bounding box temporal smoothing state
    prev_bbox = None
    ALPHA = 0.65  # EMA smoothing factor
    
    BATCH_SIZE = 16
    frame_buffer = []
    crop_info_buffer = []
    
    def run_batch(frames, crops_info):
        """Processes a batch of frames through Wav2Lip GAN"""
        n = len(frames)
        if n == 0:
            return
            
        mel_batch = []
        vid_batch = []
        valid_indices = []
        
        for idx, (f_idx, crop_data) in enumerate(crops_info):
            if crop_data is None:
                continue
            x1, y1, x2, y2, crop = crop_data
            
            # Mel chunk for this specific frame
            mel_idx = int(f_idx * 80.0 / fps)
            m_chunk = mel[:, mel_idx : mel_idx + 16]
            if m_chunk.shape[1] < 16:
                m_chunk = np.pad(m_chunk, ((0, 0), (0, 16 - m_chunk.shape[1])), mode='edge')
            m_chunk = np.expand_dims(m_chunk, axis=0)  # (1, 80, 16)
            
            # Face crop resize & mask
            crop_res = cv2.resize(crop, (96, 96)).astype(np.float32) / 255.0
            masked = crop_res.copy()
            masked[48:, :] = 0.0  # mask lower half (mouth & chin)
            vid = np.transpose(np.concatenate([masked, crop_res], axis=2), (2, 0, 1))  # (6, 96, 96)
            
            mel_batch.append(m_chunk)
            vid_batch.append(vid)
            valid_indices.append(idx)
            
        if mel_batch:
            m_arr = np.array(mel_batch, dtype=np.float32)
            v_arr = np.array(vid_batch, dtype=np.float32)
            
            preds = sess.run(None, {'source': m_arr, 'target': v_arr})[0]
            
            for k, val_idx in enumerate(valid_indices):
                f_idx, (x1, y1, x2, y2, crop) = crops_info[val_idx]
                pred_face = (np.transpose(preds[k], (1, 2, 0)) * 255.0).clip(0, 255).astype(np.uint8)
                pred_orig = cv2.resize(pred_face, (x2 - x1, y2 - y1))
                
                # Soft mouth blend mask
                mask = np.zeros((y2 - y1, x2 - x1), dtype=np.float32)
                # Mouth blend starting just under the nose
                mask[int((y2 - y1) * 0.48):, :] = 1.0
                mask = cv2.GaussianBlur(mask, (19, 19), 0)[:, :, np.newaxis]
                
                blended = (pred_orig * mask + crop * (1.0 - mask)).astype(np.uint8)
                frames[val_idx][y1:y2, x1:x2] = blended
                
        for frame in frames:
            writer.write(frame)

    print("\n--- Processing Video Frames with Audio-Driven Lip-Sync ---")
    t_prev = time.time()
    
    for f_idx in range(total_frames):
        ret, frame = cap.read()
        if not ret:
            break
            
        crop_data = None
        
        # Only lip-sync during speaking portions:
        # Frame 240 (8s) to Frame 2044 (68.1s)
        # Frames 0..239: Heavenly opening
        # Frames 2045..2428: Blessing scene & outro
        if 240 <= f_idx < 2045:
            faces = app.get(frame)
            if faces:
                # Main speaker is the largest face
                faces = sorted(faces, key=lambda f: (f.bbox[2]-f.bbox[0]) * (f.bbox[3]-f.bbox[1]), reverse=True)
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
                    crop = frame[y1:y2, x1:x2].copy()
                    crop_data = (x1, y1, x2, y2, crop)
            elif prev_bbox is not None:
                # Reuse smoothed bbox if detector missed 1 frame
                pad_x = int((prev_bbox[2] - prev_bbox[0]) * 0.1)
                pad_y = int((prev_bbox[3] - prev_bbox[1]) * 0.1)
                x1 = max(0, int(prev_bbox[0]) - pad_x)
                y1 = max(0, int(prev_bbox[1]) - pad_y)
                x2 = min(width, int(prev_bbox[2]) + pad_x)
                y2 = min(height, int(prev_bbox[3]) + pad_y)
                if x2 > x1 and y2 > y1:
                    crop = frame[y1:y2, x1:x2].copy()
                    crop_data = (x1, y1, x2, y2, crop)
        else:
            prev_bbox = None  # Reset tracking outside speaking segment
            
        frame_buffer.append(frame)
        crop_info_buffer.append((f_idx, crop_data))
        
        if len(frame_buffer) == BATCH_SIZE:
            run_batch(frame_buffer, crop_info_buffer)
            frame_buffer = []
            crop_info_buffer = []
            
        if (f_idx + 1) % 150 == 0 or f_idx == total_frames - 1:
            t_now = time.time()
            elapsed = t_now - t_prev
            speed = 150.0 / elapsed if elapsed > 0 else 0
            pct = ((f_idx + 1) / total_frames) * 100
            print(f"Lip-synced frame {f_idx + 1}/{total_frames} ({pct:.1f}%) | Speed: {speed:.1f} fps")
            t_prev = t_now

    # Flush remaining frames
    if frame_buffer:
        run_batch(frame_buffer, crop_info_buffer)

    cap.release()
    writer.release()
    print(f"\nAll frames written to {temp_nosound}")
    
    # 4. Remux with audio using FFmpeg
    print("\n--- Remuxing High Quality Audio with FFmpeg ---")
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
        output_video
    ]
    print("Executing FFmpeg command:", " ".join(cmd))
    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    if res.returncode != 0:
        print("FFmpeg stderr:", res.stderr)
        raise RuntimeError("FFmpeg multiplexing failed!")
        
    # Remove temp file
    if os.path.exists(temp_nosound):
        os.remove(temp_nosound)
        
    cap_out = cv2.VideoCapture(output_video)
    final_cnt = int(cap_out.get(cv2.CAP_PROP_FRAME_COUNT))
    final_fps = cap_out.get(cv2.CAP_PROP_FPS)
    final_dur = final_cnt / final_fps if final_fps > 0 else 0
    cap_out.release()
    
    total_time = time.time() - t_start
    print(f"\n==========================================")
    print(f"LIP-SYNC COMPLETE in {total_time:.1f}s ({total_time/60:.2f} mins)!")
    print(f"Output File: {output_video}")
    print(f"Total Frames: {final_cnt}, FPS: {final_fps}, Duration: {final_dur:.2f}s")
    print(f"==========================================")

if __name__ == '__main__':
    main()
