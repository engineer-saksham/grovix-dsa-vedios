import os
import sys
import time
import math
import cv2
import numpy as np
import onnxruntime
import subprocess

sys.path.append(os.path.abspath("tools/wav2lip-onnx-HQ"))
import audio

import insightface
from insightface.app import FaceAnalysis

def main():
    print("=== Building Flawless Dada Ji Heavenly Blessing Master Film ===", flush=True)
    t0 = time.time()
    
    target_w, target_h = 720, 1280
    fps = 30.0
    
    # Paths
    audio_path = os.path.abspath("C:/Users/saksh/.gemini/antigravity/brain/05e0d1aa-a6c1-4cae-b5f5-774ae5147bf0/.user_uploaded/uploaded_media_1795517657526.mp3")
    ref_video_path = os.path.abspath("C:/Users/saksh/.gemini/antigravity/brain/05e0d1aa-a6c1-4cae-b5f5-774ae5147bf0/.user_uploaded/media_1795517533119_0a509fb5.mp4")
    ffmpeg = os.path.abspath("node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe")
    
    img_dada_speaking = cv2.imread(os.path.abspath("out/ultimate/scene1_dada_swarg_speaking.jpg"))
    img_blessing = cv2.imread(os.path.abspath("out/ultimate/scene2_blessing.jpg"))
    img_garima_reaction = cv2.imread(os.path.abspath("out/cinematic_scenes/scene2_garima_reaction.jpg"))
    
    temp_nosound = os.path.abspath("out/flawless_nosound.mp4")
    final_output = os.path.abspath("out/Garima_Deeksha_Revised_Master.mp4")
    os.makedirs("out", exist_ok=True)
    
    # 1. Models
    print("1. Loading FaceAnalysis & Inswapper...", flush=True)
    providers = ['DmlExecutionProvider', 'CPUExecutionProvider']
    app = FaceAnalysis(name='buffalo_l', providers=providers)
    app.prepare(ctx_id=0, det_size=(640, 640))
    swapper = insightface.model_zoo.get_model('models/inswapper_128.onnx', download=False, providers=providers)
    
    src_dada = cv2.imread('C:/Users/saksh/.gemini/antigravity/brain/05e0d1aa-a6c1-4cae-b5f5-774ae5147bf0/.user_uploaded/media_1795784504337_e4c9dd9b.jpg')
    dada_face = app.get(src_dada)[0]
    
    src_garima = cv2.imread('C:/Users/saksh/.gemini/antigravity/brain/05e0d1aa-a6c1-4cae-b5f5-774ae5147bf0/.user_uploaded/media_1795517597693_a5516b36.jpg')
    garima_face = app.get(src_garima)[0]
    
    # Ensure Garima's reaction has her exact face
    faces_garima_react = app.get(img_garima_reaction)
    if faces_garima_react:
        img_garima_reaction = swapper.get(img_garima_reaction, faces_garima_react[0], garima_face, paste_back=True)
        
    # 2. Wav2Lip GAN
    print("2. Loading Wav2Lip GAN...", flush=True)
    sess_w2l = onnxruntime.InferenceSession('tools/wav2lip-onnx-HQ/checkpoints/wav2lip_gan.onnx', providers=providers)
    wav = audio.load_wav(audio_path, sr=16000)
    mel = audio.melspectrogram(wav)
    print(f"Loaded audio: {len(wav)} samples, mel shape: {mel.shape}", flush=True)
    
    # Prepare Dada speaking face crop and landmarks for Wav2Lip and Eye Blinking
    faces_speaking = app.get(img_dada_speaking)
    face_spk = faces_speaking[0]
    bbox_spk = face_spk.bbox.astype(int)
    
    # Expand slightly for mouth crop
    pad_x = int((bbox_spk[2] - bbox_spk[0]) * 0.1)
    pad_y = int((bbox_spk[3] - bbox_spk[1]) * 0.1)
    bx1 = max(0, bbox_spk[0] - pad_x)
    by1 = max(0, bbox_spk[1] - pad_y)
    bx2 = min(target_w, bbox_spk[2] + pad_x)
    by2 = min(target_h, bbox_spk[3] + pad_y)
    
    # Static base face crop
    base_face_crop = img_dada_speaking[by1:by2, bx1:bx2].copy()
    base_face_96 = cv2.resize(base_face_crop, (96, 96)).astype(np.float32) / 255.0
    masked_96 = base_face_96.copy()
    masked_96[48:, :] = 0.0
    vid_in = np.concatenate([masked_96, base_face_96], axis=2)
    vid_in = np.transpose(vid_in, (2, 0, 1))
    vid_batch = np.expand_dims(vid_in, axis=0).astype(np.float32)
    
    # Eye landmarks for natural blinking
    eyes = [(int(face_spk.kps[0][0]), int(face_spk.kps[0][1])), (int(face_spk.kps[1][0]), int(face_spk.kps[1][1]))]
    rx, ry = 22, 14
    
    # Feathery blending mask for mouth paste-back
    crop_h, crop_w = by2 - by1, bx2 - bx1
    mouth_mask = np.zeros((crop_h, crop_w), dtype=np.float32)
    m_cy = int(crop_h * 0.72)
    m_cx = int(crop_w * 0.50)
    m_ry = int(crop_h * 0.22)
    m_rx = int(crop_w * 0.32)
    cv2.ellipse(mouth_mask, (m_cx, m_cy), (m_rx, m_ry), 0, 0, 360, 1.0, -1)
    mouth_mask = cv2.GaussianBlur(mouth_mask, (25, 25), 0)[..., None]
    
    # Divine floating particles
    np.random.seed(42)
    n_particles = 35
    particles = []
    for _ in range(n_particles):
        particles.append({
            'x': np.random.uniform(0, target_w),
            'y': np.random.uniform(0, target_h),
            'speed_y': np.random.uniform(0.3, 0.9),
            'speed_x': np.random.uniform(-0.2, 0.2),
            'size': np.random.uniform(1.2, 2.8),
            'color': (np.random.randint(200, 255), np.random.randint(230, 255), 255)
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
            cv2.circle(overlay, (ix, iy), rad, p['color'], -1, cv2.LINE_AA)
        return cv2.addWeighted(overlay, 0.22, fr, 0.78, 0)
        
    # Floating rose petals for the blessing scene
    petals = []
    for _ in range(25):
        petals.append({
            'x': np.random.uniform(0, target_w),
            'y': np.random.uniform(0, target_h),
            'speed_y': np.random.uniform(1.0, 2.2),
            'speed_x': np.random.uniform(-0.5, 0.5),
            'size': np.random.uniform(3.0, 5.5),
            'angle': np.random.uniform(0, 360),
            'spin': np.random.uniform(-2.0, 2.0)
        })
        
    def add_rose_petals(fr):
        h, w = fr.shape[:2]
        overlay = fr.copy()
        for p in petals:
            p['y'] += p['speed_y']
            p['x'] += p['speed_x']
            p['angle'] += p['spin']
            if p['y'] > h:
                p['y'] = 0
                p['x'] = np.random.uniform(0, w)
            ix = int(p['x']) % w
            iy = int(p['y']) % h
            rad = int(p['size'])
            cv2.ellipse(overlay, (ix, iy), (rad, int(rad*0.6)), int(p['angle']), 0, 360, (140, 80, 230), -1, cv2.LINE_AA)
        return cv2.addWeighted(overlay, 0.35, fr, 0.65, 0)

    # Initialize video writer
    fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    writer = cv2.VideoWriter(temp_nosound, fourcc, fps, (target_w, target_h))
    total_written = 0
    
    # -------------------------------------------------------------------------
    # PART 1: HEAVENLY STAIRS DESCENT (0.0s to 5.5s = 165 frames)
    # Gates open in golden clouds, Dada ji descends steps with real walking legs.
    # SILENT OPENING (No dialogue yet!)
    # -------------------------------------------------------------------------
    print("\n--- Part 1: Descent from Heaven (165 frames = 5.5s) ---", flush=True)
    cap = cv2.VideoCapture(ref_video_path)
    
    # 0.0s - 1.67s (50 frames): Celestial gates opening
    cap.set(cv2.CAP_PROP_POS_FRAMES, 0)
    for _ in range(50):
        ret, fr = cap.read()
        if not ret: break
        if fr.shape[:2] != (target_h, target_w):
            fr = cv2.resize(fr, (target_w, target_h))
        writer.write(fr)
        total_written += 1
        
    # 1.67s - 5.5s (115 frames): Dada ji descending the stairs (frames 230 to 345)
    cap.set(cv2.CAP_PROP_POS_FRAMES, 230)
    for f_i in range(115):
        ret, fr = cap.read()
        if not ret: break
        if fr.shape[:2] != (target_h, target_w):
            fr = cv2.resize(fr, (target_w, target_h))
        # Face swap Dada ji
        faces = app.get(fr)
        if faces:
            tf = max(faces, key=lambda f: (f.bbox[2]-f.bbox[0])*(f.bbox[3]-f.bbox[1]))
            fr = swapper.get(fr, tf, dada_face, paste_back=True)
        writer.write(fr)
        total_written += 1
    cap.release()
    print(f"Part 1 done. Total written: {total_written}", flush=True)
    
    # Helper to generate Wav2Lip frame on Dada speaking image with natural blinks
    def generate_speaking_frame(audio_frame_idx, zoom=1.00):
        # 1. Mel chunk
        mel_idx = int(audio_frame_idx * 80.0 / fps)
        mel_chunk = mel[:, mel_idx : mel_idx + 16]
        if mel_chunk.shape[1] < 16:
            mel_chunk = np.pad(mel_chunk, ((0, 0), (0, 16 - mel_chunk.shape[1])), mode='edge')
        mel_batch = np.expand_dims(np.expand_dims(mel_chunk, axis=0), axis=0).astype(np.float32)
        
        # 2. Wav2Lip GAN Inference
        pred = sess_w2l.run(None, {'source': mel_batch, 'target': vid_batch})[0]
        pred_mouth = (np.transpose(pred[0], (1, 2, 0)) * 255.0).clip(0, 255).astype(np.uint8)
        pred_mouth_resized = cv2.resize(pred_mouth, (crop_w, crop_h), interpolation=cv2.INTER_CUBIC)
        
        # 3. Paste mouth onto base image
        fr = img_dada_speaking.copy()
        crop_curr = fr[by1:by2, bx1:bx2]
        blended_mouth = (crop_curr * (1.0 - mouth_mask) + pred_mouth_resized * mouth_mask).astype(np.uint8)
        fr[by1:by2, bx1:bx2] = blended_mouth
        
        # 4. Natural Eye Blink: occurs every ~3.5s (105 frames), lasts 5 frames
        blink_cycle = audio_frame_idx % 105
        if blink_cycle < 5:
            # Blink curve: 0 -> 0.6 -> 1.0 -> 0.6 -> 0.2
            blink_p = [0.4, 0.85, 1.0, 0.65, 0.25][blink_cycle]
            for cx, cy in eyes:
                ex1, ex2 = cx - rx, cx + rx
                ey1, ey2 = cy - ry, cy + ry
                eye_crop = fr[ey1:ey2, ex1:ex2].copy()
                h_c, w_c = eye_crop.shape[:2]
                mask_e = np.zeros((h_c, w_c), dtype=np.float32)
                cv2.ellipse(mask_e, (w_c//2, h_c//2), (rx-2, ry-2), 0, 0, 360, 1.0, -1)
                mask_e = cv2.GaussianBlur(mask_e, (15, 15), 0)
                upper_skin = fr[ey1 - int(ry*0.6*blink_p) : ey2 - int(ry*0.6*blink_p), ex1:ex2]
                if upper_skin.shape == eye_crop.shape:
                    blended_eye = eye_crop * (1.0 - mask_e[..., None] * blink_p * 0.90) + upper_skin * (mask_e[..., None] * blink_p * 0.90)
                    fr[ey1:ey2, ex1:ex2] = blended_eye.astype(np.uint8)
                    
        # 5. Smooth camera dolly push-in (steady, no oscillation!)
        if zoom != 1.00:
            ih, iw = fr.shape[:2]
            zw = int(iw / zoom)
            zh = int(ih / zoom)
            x1 = (iw - zw) // 2
            y1 = int((ih - zh) * 0.42) # centered on face
            fr = cv2.resize(fr[y1:y1+zh, x1:x1+zw], (target_w, target_h), interpolation=cv2.INTER_CUBIC)
            
        fr = add_divine_particles(fr)
        return fr

    # -------------------------------------------------------------------------
    # PART 2: DADA JI SPEAKS AT HEAVEN'S GATE (5.5s to 22.0s = 495 frames)
    # Audio starts: "मेरी प्यारी गरिमा, आज का दिन मेरे लिए भी कितना खास होता है..."
    # -------------------------------------------------------------------------
    print("\n--- Part 2: Speaking at Heaven's Gate (495 frames = 16.5s) ---", flush=True)
    n_p2 = 495
    for i in range(n_p2):
        audio_frame = i
        prog = i / float(n_p2)
        z = 1.000 + prog * 0.018 # subtle smooth push-in
        fr = generate_speaking_frame(audio_frame, zoom=z)
        writer.write(fr)
        total_written += 1
    print(f"Part 2 done. Total written: {total_written}", flush=True)
    
    # -------------------------------------------------------------------------
    # PART 3: EMOTIONAL REACTION CUT TO GARIMA (22.0s to 26.5s = 135 frames)
    # Audio: "तेरे जीवन का सबसे अनमोल दिन आ गया है..."
    # Garima listening with folded hands, tears of devotion
    # -------------------------------------------------------------------------
    print("\n--- Part 3: Emotional Reaction Cut to Garima (135 frames = 4.5s) ---", flush=True)
    n_p3 = 135
    for i in range(n_p3):
        prog = i / float(n_p3)
        z = 1.000 + prog * 0.020
        ih, iw = img_garima_reaction.shape[:2]
        zw = int(iw / z)
        zh = int(ih / z)
        x1 = (iw - zw) // 2
        y1 = int((ih - zh) * 0.40)
        fr = cv2.resize(img_garima_reaction[y1:y1+zh, x1:x1+zw], (target_w, target_h), interpolation=cv2.INTER_CUBIC)
        fr = add_divine_particles(fr)
        writer.write(fr)
        total_written += 1
    print(f"Part 3 done. Total written: {total_written}", flush=True)

    # -------------------------------------------------------------------------
    # PART 4: DADA JI CONTINUES SPEECH AT HEAVEN'S GATE (26.5s to 52.0s = 765 frames)
    # Audio: "जिस दिन तूने अपने मन में संयम का सपना संजोया था..."
    # -------------------------------------------------------------------------
    print("\n--- Part 4: Speech at Heaven's Gate continues (765 frames = 25.5s) ---", flush=True)
    n_p4 = 765
    start_audio_f4 = 495 + 135
    for i in range(n_p4):
        audio_frame = start_audio_f4 + i
        prog = i / float(n_p4)
        z = 1.018 + prog * 0.022
        fr = generate_speaking_frame(audio_frame, zoom=z)
        writer.write(fr)
        total_written += 1
    print(f"Part 4 done. Total written: {total_written}", flush=True)

    # -------------------------------------------------------------------------
    # PART 5: CLIMAX BLESSING SCENE (52.0s to 74.0s = 660 frames)
    # Audio: "सर पर हाथ रखूं और प्यार से कहूं मेरी बच्ची मुझे तुझ पर बहुत गर्व है..."
    # Dada ji rests his hand on Garima's head, Garima bows in dharmik lehenga.
    # NO groom, pure 2-shot blessing with golden light and floating rose petals!
    # -------------------------------------------------------------------------
    print("\n--- Part 5: Climax Blessing Moment (660 frames = 22.0s) ---", flush=True)
    n_p5 = 660
    for i in range(n_p5):
        prog = i / float(n_p5)
        z = 1.000 + prog * 0.030
        ih, iw = img_blessing.shape[:2]
        zw = int(iw / z)
        zh = int(ih / z)
        x1 = (iw - zw) // 2
        y1 = int((ih - zh) * 0.45)
        fr = cv2.resize(img_blessing[y1:y1+zh, x1:x1+zw], (target_w, target_h), interpolation=cv2.INTER_CUBIC)
        fr = add_divine_particles(fr)
        fr = add_rose_petals(fr)
        writer.write(fr)
        total_written += 1
    print(f"Part 5 done. Total written: {total_written}", flush=True)

    # -------------------------------------------------------------------------
    # PART 6: PEACEFUL OUTRO (74.0s to 86.5s = 375 frames)
    # Audio: "खूब आगे बढ़ना मेरी लाडली, तेरा दादा हमेशा तुझे अपना आशीर्वाद देता रहेगा..."
    # Dada ji smiling peacefully, gentle hand raised, fading to divine light
    # -------------------------------------------------------------------------
    print("\n--- Part 6: Peaceful Outro & Fade (375 frames = 12.5s) ---", flush=True)
    n_p6 = 375
    start_audio_f6 = start_audio_f4 + n_p4 + n_p5
    for i in range(n_p6):
        audio_frame = min(start_audio_f6 + i, int(len(wav) * fps / 16000) - 1)
        prog = i / float(n_p6)
        z = 1.030 + prog * 0.015
        fr = generate_speaking_frame(audio_frame, zoom=z)
        
        # Soft fade out in the last 45 frames (1.5s)
        if i >= n_p6 - 45:
            alpha = (n_p6 - i) / 45.0
            fr = (fr.astype(np.float32) * alpha).astype(np.uint8)
            
        writer.write(fr)
        total_written += 1
        
    writer.release()
    print(f"\nAll visual frames written: {total_written} ({total_written/fps:.2f}s)", flush=True)
    
    # -------------------------------------------------------------------------
    # MULTIPLEX AUDIO WITH FFMPEG
    # Audio starts with adelay=5500|5500 (5.5s delay for silent stairs descent)
    # -------------------------------------------------------------------------
    print("\n--- Multiplexing Audio with FFmpeg ---", flush=True)
    cmd = [
        ffmpeg, "-y",
        "-i", temp_nosound,
        "-i", audio_path,
        "-filter_complex", "[1:a]adelay=5500|5500[delayed_audio]",
        "-map", "0:v",
        "-map", "[delayed_audio]",
        "-c:v", "libx264",
        "-preset", "slow",
        "-crf", "18",
        "-pix_fmt", "yuv420p",
        "-c:a", "aac",
        "-b:a", "192k",
        "-shortest",
        final_output
    ]
    print("Running command:", " ".join(cmd), flush=True)
    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    if res.returncode == 0:
        print(f"\nSUCCESS! Master video generated at: {final_output}", flush=True)
        print(f"File size: {os.path.getsize(final_output) / (1024*1024):.2f} MB", flush=True)
    else:
        print(f"FFmpeg error: {res.stderr}", flush=True)
        
    print(f"Total time taken: {time.time() - t0:.2f}s", flush=True)

if __name__ == '__main__':
    main()
