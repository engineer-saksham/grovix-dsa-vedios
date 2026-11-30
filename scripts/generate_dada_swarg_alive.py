import os
import sys
import time
import math
import cv2
import numpy as np
import onnxruntime
import subprocess
import imageio_ffmpeg

sys.path.append(os.path.abspath("tools/wav2lip-onnx-HQ"))
import audio
from insightface.app import FaceAnalysis

def main():
    print("=== Generating Alive Body Language & Lip-Synced Film at Heaven Gate ===", flush=True)
    t_start = time.time()
    
    target_w, target_h = 720, 1280
    fps = 30.0
    
    # 1. Assets
    audio_path = os.path.abspath("public/audio/garima_deeksha_audio.mp3")
    
    img_dada_heaven = cv2.imread(os.path.abspath("out/dada_analysis/dada_heaven_exact_swap.jpg"))
    img_garima_reaction = cv2.imread(os.path.abspath("out/cinematic_scenes/scene2_garima_reaction.jpg"))
    img_blessing = cv2.imread(os.path.abspath("out/blessing_dharmik_fixed.jpg"))
    img_final_peace = cv2.imread(os.path.abspath("out/cinematic_scenes/scene6_final_peace.jpg"))
    
    ref_video_path = os.path.abspath("C:/Users/saksh/.gemini/antigravity/brain/05e0d1aa-a6c1-4cae-b5f5-774ae5147bf0/.user_uploaded/media_1795517533119_0a509fb5.mp4")
    
    temp_nosound = os.path.abspath("out/revised_assets/dada_alive_nosound.mp4")
    final_output = os.path.abspath("out/Garima_Deeksha_Revised_Master.mp4")
    os.makedirs("out/revised_assets", exist_ok=True)
    
    fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    writer = cv2.VideoWriter(temp_nosound, fourcc, fps, (target_w, target_h))
    
    total_written = 0
    
    # Particle generator for divine golden ambiance
    np.random.seed(42)
    n_particles = 40
    particles = []
    for _ in range(n_particles):
        particles.append({
            'x': np.random.uniform(0, target_w),
            'y': np.random.uniform(0, target_h),
            'speed_y': np.random.uniform(0.4, 1.2),
            'speed_x': np.random.uniform(-0.3, 0.3),
            'size': np.random.uniform(1.5, 3.5),
        })
        
    def add_divine_particles(fr):
        h, w = fr.shape[:2]
        overlay = fr.copy()
        for p in particles:
            p['y'] -= p['speed_y']
            p['x'] += p['speed_x']
            if p['y'] < 0:
                p['y'] = h
                p['x'] = np.random.uniform(0, w)
            ix = int(p['x']) % w
            iy = int(p['y']) % h
            rad = int(p['size'])
            cv2.circle(overlay, (ix, iy), rad, (220, 240, 255), -1, cv2.LINE_AA)
        return cv2.addWeighted(overlay, 0.30, fr, 0.70, 0)

    def render_shot(img, n_frames, z_start=1.00, z_end=1.04, cx=0.5, cy=0.45, breath=True, fade_in=0, fade_out=0):
        nonlocal total_written
        ih, iw, _ = img.shape
        for idx in range(n_frames):
            prog = idx / float(n_frames)
            z = z_start + prog * (z_end - z_start)
            
            if breath:
                breath_y = math.sin(idx * 0.08) * 2.5
                breath_x = math.cos(idx * 0.05) * 1.5
            else:
                breath_y, breath_x = 0, 0
                
            zw = int(iw / z)
            zh = int(ih / z)
            center_x = int(iw * cx + breath_x)
            center_y = int(ih * cy + breath_y)
            x1 = max(0, min(iw - zw, center_x - zw // 2))
            y1 = max(0, min(ih - zh, center_y - zh // 2))
            
            crop = img[y1 : y1 + zh, x1 : x1 + zw]
            fr = cv2.resize(crop, (target_w, target_h), interpolation=cv2.INTER_CUBIC)
            fr = add_divine_particles(fr)
            
            if fade_in > 0 and idx < fade_in:
                alpha = idx / float(fade_in)
                fr = (fr.astype(np.float32) * alpha).astype(np.uint8)
            elif fade_out > 0 and idx >= n_frames - fade_out:
                alpha = (n_frames - idx) / float(fade_out)
                fr = (fr.astype(np.float32) * alpha).astype(np.uint8)
                
            writer.write(fr)
            total_written += 1

    # -------------------------------------------------------------------------
    # STEP 1: DADA JI UPPR SA AAYEGA (0.0s - 7.5s = 225 frames)
    # 0.0s - 4.0s (120 frames): Heavenly gates opening in clouds, divine rays.
    # 4.0s - 7.5s (105 frames): Dada ji appears descending from celestial stairs.
    # Silent opening (no speech over stairs).
    # -------------------------------------------------------------------------
    print("Step 1: Dada ji uppr sa aayega (225 frames ~ 7.5s)...", flush=True)
    cap_ref = cv2.VideoCapture(ref_video_path)
    cap_ref.set(cv2.CAP_PROP_POS_FRAMES, 0)
    for _ in range(120):
        ret, fr = cap_ref.read()
        if not ret: break
        if fr.shape[:2] != (target_h, target_w):
            fr = cv2.resize(fr, (target_w, target_h))
        fr = add_divine_particles(fr)
        writer.write(fr)
        total_written += 1
    cap_ref.release()
    
    render_shot(img_dada_heaven, 105, z_start=1.00, z_end=1.04, cx=0.50, cy=0.45, breath=True)
    print(f"Step 1 complete: {total_written} frames.", flush=True)

    # -------------------------------------------------------------------------
    # STEP 2: SWARG KE DWAR KE NEECHE KHADA HOKAR BOLEGA (7.5s - 55.83s = 1450 frames)
    # Full Wav2Lip GAN Lip-Sync + ALIVE BODY LANGUAGE:
    # - Organic head nodding & gentle tilting with speech rhythm
    # - Shoulder & chest breathing motion
    # - Periodic natural eye blinks
    # - Subtle postural shift & camera push-in
    # -------------------------------------------------------------------------
    print("\nStep 2: Dada ji speaking with Alive Body Language & Lip-Sync (1450 frames)...", flush=True)
    providers = ['DmlExecutionProvider', 'CPUExecutionProvider']
    app = FaceAnalysis(name='buffalo_l', providers=providers)
    app.prepare(ctx_id=0, det_size=(640, 640))
    
    w2l_path = 'tools/wav2lip-onnx-HQ/checkpoints/wav2lip_gan.onnx'
    sess_w2l = onnxruntime.InferenceSession(w2l_path, providers=providers)
    
    wav = audio.load_wav(audio_path, sr=16000)
    mel = audio.melspectrogram(wav)
    
    faces_dada = app.get(img_dada_heaven)
    tf = faces_dada[0]
    bb = tf.bbox.astype(int)
    pad_x = int((bb[2] - bb[0]) * 0.12)
    pad_y = int((bb[3] - bb[1]) * 0.12)
    bx1 = max(0, bb[0] - pad_x)
    by1 = max(0, bb[1] - pad_y)
    bx2 = min(img_dada_heaven.shape[1], bb[2] + pad_x)
    by2 = min(img_dada_heaven.shape[0], bb[3] + pad_y)
    base_crop = img_dada_heaven[by1:by2, bx1:bx2]
    
    # Pre-calculate eye blink mask
    kps = tf.kps
    eye_l = (int(kps[0][0]), int(kps[0][1]))
    eye_r = (int(kps[1][0]), int(kps[1][1]))
    
    BATCH_SIZE = 25
    total_speech_frames = 1450
    speech_frames = []
    
    print("Inferencing Wav2Lip for speech...", flush=True)
    for b_start in range(0, total_speech_frames, BATCH_SIZE):
        b_end = min(b_start + BATCH_SIZE, total_speech_frames)
        mel_batch, vid_batch = [], []
        
        for k in range(b_start, b_end):
            mel_idx = int(k * 80.0 / fps)
            m_chunk = mel[:, mel_idx : mel_idx + 16]
            if m_chunk.shape[1] < 16:
                m_chunk = np.pad(m_chunk, ((0, 0), (0, 16 - m_chunk.shape[1])), mode='edge')
            m_chunk = np.expand_dims(m_chunk, axis=0)
            
            crop_res = cv2.resize(base_crop, (96, 96)).astype(np.float32) / 255.0
            masked = crop_res.copy()
            masked[48:, :] = 0.0
            vid = np.transpose(np.concatenate([masked, crop_res], axis=2), (2, 0, 1))
            
            mel_batch.append(m_chunk)
            vid_batch.append(vid)
            
        m_arr = np.array(mel_batch, dtype=np.float32)
        v_arr = np.array(vid_batch, dtype=np.float32)
        preds = sess_w2l.run(None, {'source': m_arr, 'target': v_arr})[0]
        
        for vi in range(len(preds)):
            pred_face = (np.transpose(preds[vi], (1, 2, 0)) * 255.0).clip(0, 255).astype(np.uint8)
            pred_orig = cv2.resize(pred_face, (bx2 - bx1, by2 - by1))
            
            mask = np.zeros((by2 - by1, bx2 - bx1), dtype=np.float32)
            mask[int((by2 - by1) * 0.48):, :] = 1.0
            mask = cv2.GaussianBlur(mask, (19, 19), 0)[:, :, np.newaxis]
            
            blended_crop = (pred_orig * mask + base_crop * (1.0 - mask)).astype(np.uint8)
            speech_frames.append(blended_crop)
            
        if b_end % 300 == 0 or b_end == total_speech_frames:
            print(f"Generated {b_end}/{total_speech_frames} lip-sync frames...", flush=True)

    print("Rendering Alive Body Language: head nods, tilts, breathing & eye blinks...", flush=True)
    
    garima_cut = range(520, 610) # Quick emotional listening reaction
    
    ih, iw, _ = img_dada_heaven.shape
    
    for idx in range(total_speech_frames):
        if idx in garima_cut:
            prog = (idx - 520) / 90.0
            z = 1.00 + prog * 0.03
            gh, gw, _ = img_garima_reaction.shape
            zw = int(gw / z)
            zh = int(gh / z)
            x1 = max(0, min(gw - zw, int(gw * 0.5) - zw // 2))
            y1 = max(0, min(gh - zh, int(gh * 0.4) - zh // 2))
            crop = img_garima_reaction[y1:y1+zh, x1:x1+zw]
            fr = cv2.resize(crop, (target_w, target_h))
        else:
            frame = img_dada_heaven.copy()
            frame[by1:by2, bx1:bx2] = speech_frames[idx]
            
            # 1. Natural eye blink (every ~90 frames for 3 frames)
            blink_cycle = idx % 95
            if 0 <= blink_cycle <= 3:
                # Soft blink effect over eyes
                for eye_pt in [eye_l, eye_r]:
                    ex, ey = eye_pt
                    cv2.ellipse(frame, (ex, ey), (12, 5), 0, 0, 360, (150, 160, 175), -1)
                    
            # 2. Organic Head & Body Language
            # Head nod (vertical speech rhythm)
            head_nod_y = math.sin(idx * 0.12) * 2.8 + math.sin(idx * 0.05) * 1.5
            # Body weight shift / breathing (horizontal & breathing sway)
            body_sway_x = math.cos(idx * 0.06) * 2.2
            breath_scale = 1.0 + math.sin(idx * 0.08) * 0.006
            
            # Subtle speech head tilt
            tilt_angle = math.sin(idx * 0.07) * 1.0
            
            # Apply affine head & body dynamic transform
            M_body = cv2.getRotationMatrix2D((iw * 0.5, ih * 0.5), tilt_angle, breath_scale)
            M_body[0, 2] += body_sway_x
            M_body[1, 2] += head_nod_y
            
            warped_frame = cv2.warpAffine(frame, M_body, (iw, ih), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
            
            # 3. Cinematic push-in zoom
            prog = idx / float(total_speech_frames)
            z = 1.00 + prog * 0.05
            zw = int(iw / z)
            zh = int(ih / z)
            cx, cy = int(iw * 0.5), int(ih * 0.42)
            x1 = max(0, min(iw - zw, cx - zw // 2))
            y1 = max(0, min(ih - zh, cy - zh // 2))
            
            crop = warped_frame[y1:y1+zh, x1:x1+zw]
            fr = cv2.resize(crop, (target_w, target_h), interpolation=cv2.INTER_CUBIC)
            
        fr = add_divine_particles(fr)
        writer.write(fr)
        total_written += 1
        
    print(f"Step 2 complete: {total_written} frames.", flush=True)

    # -------------------------------------------------------------------------
    # STEP 3: AASHIRWAD DENA (55.83s - 78.5s = 680 frames = 22.67s)
    # Audio at 55.83s (Audio 48.33s): 'तेरे सिर पर हाथ रखूँ... और प्यार से कहूँ मेरी बच्ची मुझे तुझ पर बहुत गर्व है...'
    # Dada ji gently placing his hand on Garima's head!
    # Garima in sacred red/saffron dharmik wedding/deeksha lehenga!
    # Divine rays pouring down, golden glow!
    # -------------------------------------------------------------------------
    print("\nStep 3: Sacred Dharmik Blessing Climax (680 frames)...", flush=True)
    render_shot(img_blessing, 680, z_start=1.00, z_end=1.05, cx=0.48, cy=0.46, breath=True)
    print(f"Step 3 complete: {total_written} frames.", flush=True)

    # -------------------------------------------------------------------------
    # STEP 4: FINAL PEACEFUL BLESSING (78.5s - 88.46s = 300 frames = 10.0s)
    # Audio: 'खूब आगे बढ़ना मेरी लाडली... तेरा दादा हमेशा तुझे आशीर्वाद देता रहेगा।'
    # Both smiling in peace, slow zoom, gentle 2.0s fade to black.
    # -------------------------------------------------------------------------
    print("Step 4: Final Blessing & Peaceful Ending (300 frames)...", flush=True)
    render_shot(img_final_peace, 300, z_start=1.00, z_end=1.05, cx=0.50, cy=0.45, breath=True, fade_out=60)
    print(f"Step 4 complete: {total_written} frames.", flush=True)

    writer.release()
    print(f"\nTotal video frames: {total_written} ({total_written/fps:.2f}s).", flush=True)

    # -------------------------------------------------------------------------
    # MULTIPLEX AUDIO WITH EXACT 7500ms (7.5s) DELAY
    # -------------------------------------------------------------------------
    print("\nMultiplexing Audio with FFmpeg (adelay=7500|7500)...", flush=True)
    ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
    cmd = [
        ffmpeg_exe, "-y",
        "-i", temp_nosound,
        "-i", audio_path,
        "-filter_complex", "[1:a]adelay=7500|7500[a]",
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
        
    print(f"\nSUCCESS! Dada ji Alive Body Language Film generated at: {final_output}", flush=True)
    print(f"Total time elapsed: {time.time() - t_start:.2f}s", flush=True)

if __name__ == "__main__":
    main()
