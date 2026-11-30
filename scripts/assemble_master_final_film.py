import os
import sys
import time
import math
import cv2
import numpy as np
import onnxruntime
import subprocess
from PIL import Image, ImageDraw, ImageFont, ImageFilter

sys.path.append(os.path.abspath("tools/wav2lip-onnx-HQ"))
import audio

import insightface
from insightface.app import FaceAnalysis

def add_golden_devanagari_text(fr, text="॥ मत्थेण वंदामि ॥", alpha=1.0):
    img_pil = Image.fromarray(cv2.cvtColor(fr, cv2.COLOR_BGR2RGB))
    draw = ImageDraw.Draw(img_pil)
    font_path = "C:/Windows/Fonts/Nirmala.ttc"
    font = ImageFont.truetype(font_path, 76)
    
    bbox = draw.textbbox((0, 0), text, font=font)
    t_w = bbox[2] - bbox[0]
    t_h = bbox[3] - bbox[1]
    
    x = (fr.shape[1] - t_w) // 2
    y = int(fr.shape[0] * 0.82)
    
    glow = Image.new("RGBA", img_pil.size, (0, 0, 0, 0))
    glow_draw = ImageDraw.Draw(glow)
    
    glow_draw.text((x, y), text, font=font, fill=(255, 215, 80, int(210 * alpha)))
    glow = glow.filter(ImageFilter.GaussianBlur(radius=10))
    
    glow_draw2 = ImageDraw.Draw(glow)
    glow_draw2.text((x, y), text, font=font, fill=(255, 255, 235, int(255 * alpha)))
    
    img_pil.paste(glow, (0, 0), glow)
    return cv2.cvtColor(np.array(img_pil), cv2.COLOR_RGB2BGR)

def main():
    print("=== Assembling Complete Full HD Master Film with 'मत्थेण वंदामि' Finale ===", flush=True)
    t0 = time.time()
    
    target_w, target_h = 1080, 1920
    fps = 30.0
    
    # Paths
    audio_path = os.path.abspath("out/voice_with_vandami.wav")
    master_soundtrack = os.path.abspath("out/master_devotional_soundtrack_vandami.wav")
    ref_video_path = os.path.abspath("C:/Users/saksh/.gemini/antigravity/brain/05e0d1aa-a6c1-4cae-b5f5-774ae5147bf0/.user_uploaded/media_1795517533119_0a509fb5.mp4")
    ffmpeg = os.path.abspath("node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe")
    
    bg_stairs_1080 = cv2.imread(os.path.abspath("public/stairs/bg_stairs_1080.jpg"))
    pa_img = cv2.imread(os.path.abspath("public/stairs/pose_a.png"), cv2.IMREAD_UNCHANGED)
    pb_img = cv2.imread(os.path.abspath("public/stairs/pose_b.png"), cv2.IMREAD_UNCHANGED)
    sh, sw = pa_img.shape[:2]

    raw_speaking = cv2.imread(os.path.abspath("out/ultimate/scene1_dada_swarg_speaking.jpg"))
    raw_blessing = cv2.imread(os.path.abspath("out/ultimate/scene2_blessing.jpg"))
    raw_garima = cv2.imread(os.path.abspath("out/ultimate/scene3_garima_exact.jpg"))
    
    img_dada_speaking = cv2.resize(raw_speaking, (target_w, target_h), interpolation=cv2.INTER_LANCZOS4)
    img_blessing = cv2.resize(raw_blessing, (target_w, target_h), interpolation=cv2.INTER_LANCZOS4)
    img_garima_exact = cv2.resize(raw_garima, (target_w, target_h), interpolation=cv2.INTER_LANCZOS4)

    mist_h, mist_w = 140, 420
    mist_tex = np.zeros((mist_h, mist_w, 4), dtype=np.uint8)
    cv2.ellipse(mist_tex, (mist_w//2, mist_h//2), (mist_w//2 - 10, mist_h//2 - 10), 0, 0, 360, (255, 255, 255, 180), -1)
    mist_tex = cv2.GaussianBlur(mist_tex, (55, 55), 0)

    flare_tex = np.zeros((target_h, target_w, 3), dtype=np.float32)
    cv2.circle(flare_tex, (target_w//2, int(target_h*0.35)), 650, (190, 235, 255), -1)
    flare_tex = cv2.GaussianBlur(flare_tex, (101, 101), 0) / 255.0
    
    temp_nosound = os.path.abspath("out/final_visual_nosound_1080p.mp4")
    final_output = os.path.abspath("out/Garima_Deeksha_Revised_Master.mp4")
    os.makedirs("out", exist_ok=True)
    
    # Models
    print("1. Loading FaceAnalysis & Inswapper...", flush=True)
    providers = ['DmlExecutionProvider', 'CPUExecutionProvider']
    app = FaceAnalysis(name='buffalo_l', providers=providers)
    app.prepare(ctx_id=0, det_size=(640, 640))
    
    # Wav2Lip GAN
    print("2. Loading Wav2Lip GAN...", flush=True)
    sess_w2l = onnxruntime.InferenceSession('tools/wav2lip-onnx-HQ/checkpoints/wav2lip_gan.onnx', providers=providers)
    wav = audio.load_wav(audio_path, sr=16000)
    mel = audio.melspectrogram(wav)
    print(f"Loaded audio: {len(wav)} samples, mel shape: {mel.shape}", flush=True)
    
    faces_speaking = app.get(img_dada_speaking)
    face_spk = faces_speaking[0]
    bbox_spk = face_spk.bbox.astype(int)
    
    pad_x = int((bbox_spk[2] - bbox_spk[0]) * 0.1)
    pad_y = int((bbox_spk[3] - bbox_spk[1]) * 0.1)
    bx1 = max(0, bbox_spk[0] - pad_x)
    by1 = max(0, bbox_spk[1] - pad_y)
    bx2 = min(target_w, bbox_spk[2] + pad_x)
    by2 = min(target_h, bbox_spk[3] + pad_y)
    
    base_face_crop = img_dada_speaking[by1:by2, bx1:bx2].copy()
    base_face_96 = cv2.resize(base_face_crop, (96, 96), interpolation=cv2.INTER_AREA).astype(np.float32) / 255.0
    masked_96 = base_face_96.copy()
    masked_96[48:, :] = 0.0
    vid_in = np.concatenate([masked_96, base_face_96], axis=2)
    vid_in = np.transpose(vid_in, (2, 0, 1))
    vid_batch = np.expand_dims(vid_in, axis=0).astype(np.float32)
    
    eyes = [(int(face_spk.kps[0][0]), int(face_spk.kps[0][1])), (int(face_spk.kps[1][0]), int(face_spk.kps[1][1]))]
    rx, ry = int(22 * 1.5), int(14 * 1.5)
    
    crop_h, crop_w = by2 - by1, bx2 - bx1
    mouth_mask = np.zeros((crop_h, crop_w), dtype=np.float32)
    m_cy = int(crop_h * 0.72)
    m_cx = int(crop_w * 0.50)
    m_ry = int(crop_h * 0.22)
    m_rx = int(crop_w * 0.32)
    cv2.ellipse(mouth_mask, (m_cx, m_cy), (m_rx, m_ry), 0, 0, 360, 1.0, -1)
    mouth_mask = cv2.GaussianBlur(mouth_mask, (35, 35), 0)[..., None]
    
    np.random.seed(42)
    n_particles = 40
    particles = []
    for _ in range(n_particles):
        particles.append({
            'x': np.random.uniform(0, target_w),
            'y': np.random.uniform(0, target_h),
            'speed_y': np.random.uniform(0.4, 1.2),
            'speed_x': np.random.uniform(-0.3, 0.3),
            'size': np.random.uniform(1.8, 3.5),
            'color': (np.random.randint(210, 255), np.random.randint(235, 255), 255)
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
        return cv2.addWeighted(overlay, 0.20, fr, 0.80, 0)
        
    petals = []
    for _ in range(28):
        petals.append({
            'x': np.random.uniform(0, target_w),
            'y': np.random.uniform(0, target_h),
            'speed_y': np.random.uniform(1.2, 2.5),
            'speed_x': np.random.uniform(-0.6, 0.6),
            'size': np.random.uniform(4.0, 7.5),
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

    fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    writer = cv2.VideoWriter(temp_nosound, fourcc, fps, (target_w, target_h))
    total_written = 0
    
    # -------------------------------------------------------------------------
    # PART 1: HEAVENLY GATES OPEN (0.0s to 1.8s = 54 frames)
    # -------------------------------------------------------------------------
    print("\n--- Part 1: Golden Celestial Gates Opening (54 frames = 1.8s) ---", flush=True)
    cap = cv2.VideoCapture(ref_video_path)
    cap.set(cv2.CAP_PROP_POS_FRAMES, 0)
    for _ in range(54):
        ret, fr = cap.read()
        if not ret: break
        fr = cv2.resize(fr, (target_w, target_h), interpolation=cv2.INTER_LANCZOS4)
        writer.write(fr)
        total_written += 1
    cap.release()

    # -------------------------------------------------------------------------
    # PART 2: REALISTIC WALKING DESCENT DOWN HEAVENLY STAIRS (1.8s to 5.5s = 111 frames)
    # 4 distinct steps with alternating feet (Pose A -> Pose B -> Pose A -> Pose B),
    # realistic footfall bob, weight transfer sway, marble contact shadows,
    # perspective expansion (0.48 to 1.02), background camera push, and divine flare transition!
    # -------------------------------------------------------------------------
    print("\n--- Part 2: Realistic Walking Descent down Heavenly Stairs (111 frames = 3.7s) ---", flush=True)
    n_p2 = 111
    anchors = [
        (930, 0.48, 0.0),
        (1100, 0.62, 1.0),
        (1270, 0.76, -1.0),
        (1450, 0.90, 1.0),
        (1620, 1.02, 0.0)
    ]

    for i in range(n_p2):
        prog = i / float(n_p2 - 1)
        
        # Background camera push
        z_bg = 1.000 + prog * 0.070
        zw = int(target_w / z_bg)
        zh = int(target_h / z_bg)
        bg_x1 = (target_w - zw) // 2
        bg_y1 = int((target_h - zh) * 0.32)
        bg_frame = cv2.resize(bg_stairs_1080[bg_y1:bg_y1+zh, bg_x1:bg_x1+zw], (target_w, target_h), interpolation=cv2.INTER_LANCZOS4)
        
        # 4 distinct stairs
        step_idx = min(int(prog * 4.0), 3)
        local_p = (prog * 4.0) - step_idx
        
        y0, s0, sw0 = anchors[step_idx]
        y1, s1, sw1 = anchors[step_idx + 1]
        
        if local_p < 0.20:
            sp = 0.0
            bob = - np.sin(local_p / 0.20 * np.pi) * 5.0
        elif local_p < 0.80:
            norm_p = (local_p - 0.20) / 0.60
            sp = 0.5 - 0.5 * np.cos(norm_p * np.pi)
            bob = np.sin(norm_p * np.pi) * 14.0
        else:
            sp = 1.0
            cushion_p = (local_p - 0.80) / 0.20
            bob = np.sin(cushion_p * np.pi) * 7.0
            
        cur_y = y0 + (y1 - y0) * sp + bob * (s0 + (s1 - s0) * sp)
        cur_scale = s0 + (s1 - s0) * sp
        cur_sway = (sw0 + (sw1 - sw0) * sp) * 12.0 * cur_scale
        tilt = (sw0 + (sw1 - sw0) * sp) * 1.2
        
        # Alternate poses for real stepping:
        if step_idx % 2 == 0:
            active_sprite = pa_img
            if local_p > 0.85:
                blend_w = (local_p - 0.85) / 0.15
                active_sprite = cv2.addWeighted(pa_img, 1.0 - blend_w, pb_img, blend_w, 0)
        else:
            active_sprite = pb_img
            if local_p > 0.85:
                blend_w = (local_p - 0.85) / 0.15
                active_sprite = cv2.addWeighted(pb_img, 1.0 - blend_w, pa_img, blend_w, 0)
                
        s_bgr = active_sprite[:, :, :3]
        s_alpha = (active_sprite[:, :, 3].astype(np.float32) / 255.0)[..., None]
        
        cw = int(sw * cur_scale)
        ch = int(sh * cur_scale)
        spr_res = cv2.resize(s_bgr, (cw, ch), interpolation=cv2.INTER_LANCZOS4)
        alp_res = cv2.resize(s_alpha, (cw, ch), interpolation=cv2.INTER_LANCZOS4)[..., None]
        
        M = cv2.getRotationMatrix2D((cw//2, ch//2), tilt, 1.0)
        spr_rot = cv2.warpAffine(spr_res, M, (cw, ch))
        alp_rot = cv2.warpAffine(alp_res, M, (cw, ch))[..., None]
        
        feet_y = int(cur_y)
        top_y = feet_y - ch
        center_x = int(target_w // 2 + cur_sway)
        left_x = center_x - cw // 2
        
        frame = bg_frame.copy()
        
        # Marble contact shadow
        shad_w = int(cw * 0.70)
        shad_h = int(22 * cur_scale)
        shadow = np.zeros((shad_h, shad_w), dtype=np.uint8)
        cv2.ellipse(shadow, (shad_w//2, shad_h//2), (shad_w//2 - 5, shad_h//2 - 3), 0, 0, 360, 255, -1)
        shadow = cv2.GaussianBlur(shadow, (21, 21), 0).astype(np.float32) / 255.0 * 0.40
        
        sh_x1 = max(0, center_x - shad_w // 2)
        sh_y1 = max(0, feet_y - int(shad_h * 0.40))
        sh_x2 = min(target_w, sh_x1 + shad_w)
        sh_y2 = min(target_h, sh_y1 + shad_h)
        
        pw = sh_x2 - sh_x1
        ph = sh_y2 - sh_y1
        if pw > 0 and ph > 0:
            s_crop = shadow[:ph, :pw, None]
            frame[sh_y1:sh_y2, sh_x1:sh_x2] = (frame[sh_y1:sh_y2, sh_x1:sh_x2].astype(np.float32) * (1.0 - s_crop * 0.70)).astype(np.uint8)
            
        # Place Dada ji
        dx1, dy1 = max(0, left_x), max(0, top_y)
        dx2, dy2 = min(target_w, left_x + cw), min(target_h, top_y + ch)
        sx1, sy1 = max(0, -left_x), max(0, -top_y)
        sx2, sy2 = min(cw, target_w - left_x), min(ch, target_h - top_y)
        
        if dx2 > dx1 and dy2 > dy1:
            p_bg = frame[dy1:dy2, dx1:dx2].astype(np.float32)
            p_spr = spr_rot[sy1:sy2, sx1:sx2].astype(np.float32)
            p_alp = alp_rot[sy1:sy2, sx1:sx2]
            
            # Golden rim light when near top gate
            if prog < 0.25:
                halo_int = (0.25 - prog) / 0.25
                p_spr = np.clip(p_spr * (1.0 + 0.22 * halo_int), 0, 255)
                
            frame[dy1:dy2, dx1:dx2] = (p_bg * (1.0 - p_alp) + p_spr * p_alp).astype(np.uint8)
            
        # Clouds around feet on lower steps
        if prog > 0.60:
            c_prog = (prog - 0.60) / 0.40
            mw = int(mist_w * cur_scale * 1.4)
            mh = int(mist_h * cur_scale * 1.4)
            mist_scaled = cv2.resize(mist_tex, (mw, mh), interpolation=cv2.INTER_LINEAR)
            m_bgr = mist_scaled[:, :, :3]
            m_alp = (mist_scaled[:, :, 3].astype(np.float32) / 255.0 * 0.40 * c_prog)[..., None]
            
            mx1 = max(0, center_x - mw // 2)
            my1 = max(0, feet_y - int(mh * 0.60))
            mx2 = min(target_w, mx1 + mw)
            my2 = min(target_h, my1 + mh)
            
            smw = mx2 - mx1
            smh = my2 - my1
            if smw > 0 and smh > 0:
                c_patch = frame[my1:my2, mx1:mx2].astype(np.float32)
                m_patch_bgr = m_bgr[:smh, :smw].astype(np.float32)
                m_patch_alp = m_alp[:smh, :smw]
                frame[my1:my2, mx1:mx2] = (c_patch * (1.0 - m_patch_alp) + m_patch_bgr * m_patch_alp).astype(np.uint8)
                
        # Transition into Scene 1 with radiant golden flare in final 8 frames (0.27s)
        if i >= n_p2 - 8:
            fade_t = (i - (n_p2 - 8)) / 8.0
            flare_intensity = np.sin(fade_t * np.pi) * 0.45
            blended = cv2.addWeighted(frame, 1.0 - fade_t, img_dada_speaking, fade_t, 0).astype(np.float32)
            frame = np.clip(blended + flare_tex * 255.0 * flare_intensity, 0, 255).astype(np.uint8)
            
        frame = add_divine_particles(frame)
        writer.write(frame)
        total_written += 1

    def generate_speaking_frame(audio_frame_idx, zoom=1.00):
        mel_idx = int(audio_frame_idx * 80.0 / fps)
        mel_chunk = mel[:, mel_idx : mel_idx + 16]
        if mel_chunk.shape[1] < 16:
            mel_chunk = np.pad(mel_chunk, ((0, 0), (0, 16 - mel_chunk.shape[1])), mode='edge')
        mel_batch = np.expand_dims(np.expand_dims(mel_chunk, axis=0), axis=0).astype(np.float32)
        
        pred = sess_w2l.run(None, {'source': mel_batch, 'target': vid_batch})[0]
        pred_mouth = (np.transpose(pred[0], (1, 2, 0)) * 255.0).clip(0, 255).astype(np.uint8)
        
        pred_mouth_resized = cv2.resize(pred_mouth, (crop_w, crop_h), interpolation=cv2.INTER_LANCZOS4)
        gaussian = cv2.GaussianBlur(pred_mouth_resized, (0, 0), 1.5)
        pred_mouth_sharp = cv2.addWeighted(pred_mouth_resized, 1.25, gaussian, -0.25, 0)
        
        fr = img_dada_speaking.copy()
        crop_curr = fr[by1:by2, bx1:bx2]
        blended_mouth = (crop_curr * (1.0 - mouth_mask) + pred_mouth_sharp * mouth_mask).astype(np.uint8)
        fr[by1:by2, bx1:bx2] = blended_mouth
        
        blink_cycle = audio_frame_idx % 105
        if blink_cycle < 5:
            blink_p = [0.4, 0.85, 1.0, 0.65, 0.25][blink_cycle]
            for cx, cy in eyes:
                ex1, ex2 = cx - rx, cx + rx
                ey1, ey2 = cy - ry, cy + ry
                eye_crop = fr[ey1:ey2, ex1:ex2].copy()
                h_c, w_c = eye_crop.shape[:2]
                mask_e = np.zeros((h_c, w_c), dtype=np.float32)
                cv2.ellipse(mask_e, (w_c//2, h_c//2), (rx-2, ry-2), 0, 0, 360, 1.0, -1)
                mask_e = cv2.GaussianBlur(mask_e, (21, 21), 0)
                upper_skin = fr[ey1 - int(ry*0.6*blink_p) : ey2 - int(ry*0.6*blink_p), ex1:ex2]
                if upper_skin.shape == eye_crop.shape:
                    blended_eye = eye_crop * (1.0 - mask_e[..., None] * blink_p * 0.90) + upper_skin * (mask_e[..., None] * blink_p * 0.90)
                    fr[ey1:ey2, ex1:ex2] = blended_eye.astype(np.uint8)
                    
        if zoom != 1.00:
            ih, iw = fr.shape[:2]
            zw = int(iw / zoom)
            zh = int(ih / zoom)
            x1 = (iw - zw) // 2
            y1 = int((ih - zh) * 0.42)
            fr = cv2.resize(fr[y1:y1+zh, x1:x1+zw], (target_w, target_h), interpolation=cv2.INTER_LANCZOS4)
            
        fr = add_divine_particles(fr)
        return fr

    # -------------------------------------------------------------------------
    # PART 3: DADA JI SPEAKS AT HEAVEN'S GATE (5.5s to 22.0s = 495 frames)
    # -------------------------------------------------------------------------
    print("\n--- Part 3: Speaking at Heaven's Gate (495 frames = 16.5s) ---", flush=True)
    n_p3 = 495
    for i in range(n_p3):
        prog = i / float(n_p3)
        z = 1.000 + prog * 0.018
        fr = generate_speaking_frame(i, zoom=z)
        writer.write(fr)
        total_written += 1

    # -------------------------------------------------------------------------
    # PART 4: EMOTIONAL REACTION OF REAL GARIMA (22.0s to 26.5s = 135 frames)
    # -------------------------------------------------------------------------
    print("\n--- Part 4: Emotional Reaction of Real Garima (135 frames = 4.5s) ---", flush=True)
    n_p4 = 135
    ih_g, iw_g = img_garima_exact.shape[:2]
    for i in range(n_p4):
        prog = i / float(n_p4)
        z = 1.000 + prog * 0.025
        zw = int(iw_g / z)
        zh = int(ih_g / z)
        x1 = (iw_g - zw) // 2
        y1 = int((ih_g - zh) * 0.40)
        crop_g = img_garima_exact[y1:y1+zh, x1:x1+zw]
        fr = cv2.resize(crop_g, (target_w, target_h), interpolation=cv2.INTER_LANCZOS4)
        fr = add_divine_particles(fr)
        writer.write(fr)
        total_written += 1

    # -------------------------------------------------------------------------
    # PART 5: DADA JI CONTINUES SPEECH AT HEAVEN'S GATE (26.5s to 52.0s = 765 frames)
    # -------------------------------------------------------------------------
    print("\n--- Part 5: Speech continues at Heaven's Gate (765 frames = 25.5s) ---", flush=True)
    n_p5 = 765
    start_audio_f5 = 495 + 135
    for i in range(n_p5):
        audio_frame = start_audio_f5 + i
        prog = i / float(n_p5)
        z = 1.018 + prog * 0.022
        fr = generate_speaking_frame(audio_frame, zoom=z)
        writer.write(fr)
        total_written += 1

    # -------------------------------------------------------------------------
    # PART 6: CLIMAX BLESSING SCENE (52.0s to 74.0s = 660 frames)
    # -------------------------------------------------------------------------
    print("\n--- Part 6: Climax Blessing Moment (660 frames = 22.0s) ---", flush=True)
    n_p6 = 660
    ih_b, iw_b = img_blessing.shape[:2]
    for i in range(n_p6):
        prog = i / float(n_p6)
        z = 1.000 + prog * 0.030
        zw = int(iw_b / z)
        zh = int(ih_b / z)
        x1 = (iw_b - zw) // 2
        y1 = int((ih_b - zh) * 0.45)
        crop_b = img_blessing[y1:y1+zh, x1:x1+zw]
        fr = cv2.resize(crop_b, (target_w, target_h), interpolation=cv2.INTER_LANCZOS4)
        fr = add_divine_particles(fr)
        fr = add_rose_petals(fr)
        writer.write(fr)
        total_written += 1

    # -------------------------------------------------------------------------
    # PART 7: FINAL MONOLOGUE AT HEAVEN'S GATE (74.0s to 86.5s = 375 frames)
    # "...तेरा दादा हमेशा तुझे अपना आशीर्वाद देता रहेगा"
    # -------------------------------------------------------------------------
    print("\n--- Part 7: Final Monologue at Heaven's Gate (375 frames = 12.5s) ---", flush=True)
    n_p7 = 375
    start_audio_f7 = start_audio_f5 + n_p5 + n_p6
    for i in range(n_p7):
        audio_frame = start_audio_f7 + i
        prog = i / float(n_p7)
        z = 1.030 + prog * 0.015
        fr = generate_speaking_frame(audio_frame, zoom=z)
        writer.write(fr)
        total_written += 1

    # -------------------------------------------------------------------------
    # PART 8: "मत्थेण वंदामि" SACRED GRAND FINALE (86.5s to 95.0s = 255 frames)
    # User's uploaded audio chants: "मथेण वन्दामि, मथेण वन्दामि, मथेण वन्दामि"
    # Golden calligraphy "॥ मत्थेण वंदामि ॥" fades in at bottom with divine aura
    # -------------------------------------------------------------------------
    print("\n--- Part 8: 'मत्थेण वंदामि' Sacred Grand Finale (255 frames = 8.5s) ---", flush=True)
    n_p8 = 255
    start_audio_f8 = start_audio_f7 + n_p7
    for i in range(n_p8):
        audio_frame = min(start_audio_f8 + i, int(len(wav) * fps / 16000) - 1)
        prog = i / float(n_p8)
        z = 1.040 + prog * 0.010
        fr = generate_speaking_frame(audio_frame, zoom=z)
        
        # Golden text fade-in over 25 frames (~0.8s)
        text_alpha = min(1.0, i / 25.0)
        fr = add_golden_devanagari_text(fr, "॥ मत्थेण वंदामि ॥", alpha=text_alpha)
        
        # Soft celestial fade in the final 45 frames (1.5s)
        if i >= n_p8 - 45:
            fade_p = (n_p8 - i) / 45.0
            fr = (fr.astype(np.float32) * fade_p).astype(np.uint8)
            
        writer.write(fr)
        total_written += 1

    writer.release()
    print(f"\nAll visual frames written: {total_written} ({total_written/fps:.2f}s)", flush=True)

    # -------------------------------------------------------------------------
    # HIGH-FIDELITY MULTIPLEXING (CRF 15, Preset Slow, 320k Audio)
    # -------------------------------------------------------------------------
    print("\n--- Multiplexing Full HD Video with Master Soundtrack ---", flush=True)
    cmd = [
        ffmpeg, "-y",
        "-i", temp_nosound,
        "-i", master_soundtrack,
        "-map", "0:v",
        "-map", "1:a",
        "-c:v", "libx264",
        "-preset", "slow",
        "-crf", "15",
        "-tune", "film",
        "-pix_fmt", "yuv420p",
        "-c:a", "aac",
        "-b:a", "320k",
        "-shortest",
        final_output
    ]
    print("Running command:", " ".join(cmd), flush=True)
    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    if res.returncode == 0:
        print(f"\nSUCCESS! Master Final Film with Vandami Finale generated at: {final_output}", flush=True)
        print(f"File size: {os.path.getsize(final_output) / (1024*1024):.2f} MB", flush=True)
        
        # Copy to Downloads and Desktop
        subprocess.run(f'copy /Y "{final_output}" "C:\\Users\\saksh\\Downloads\\Garima_Deeksha_Aashirwad_Master.mp4"', shell=True)
        subprocess.run(f'copy /Y "{final_output}" "C:\\Users\\saksh\\Desktop\\Garima_Deeksha_Aashirwad_Master.mp4"', shell=True)
        print("Updated copies in Downloads and Desktop successfully!", flush=True)
    else:
        print(f"FFmpeg error: {res.stderr}", flush=True)
        
    print(f"Total time taken: {time.time() - t0:.2f}s", flush=True)

if __name__ == '__main__':
    main()
