import os
import sys
import cv2
import numpy as np
import onnxruntime
import soundfile as sf

sys.path.append(os.path.abspath("tools/wav2lip-onnx-HQ"))
import audio
from hparams import hparams as hp

import insightface
from insightface.app import FaceAnalysis

# Load Wav2Lip GAN model
model_path = os.path.abspath("tools/wav2lip-onnx-HQ/checkpoints/wav2lip_gan.onnx")
sess = onnxruntime.InferenceSession(model_path, providers=['DmlExecutionProvider', 'CPUExecutionProvider'])

# Load Face Analysis
app = FaceAnalysis(name='buffalo_l', providers=['DmlExecutionProvider', 'CPUExecutionProvider'])
app.prepare(ctx_id=0, det_size=(640, 640))

# Load Audio and compute exact melspectrogram using audio.py
audio_path = os.path.abspath("public/audio/garima_deeksha_audio.mp3")
wav = audio.load_wav(audio_path, sr=16000)
mel = audio.melspectrogram(wav)
print(f"Loaded audio: {len(wav)} samples ({len(wav)/16000:.2f}s), mel shape: {mel.shape}")

# Load test frame (35s)
test_frame = cv2.imread(os.path.abspath("out/final_verify_35s.jpg"))
h, w, _ = test_frame.shape

faces = app.get(test_frame)
face = faces[0]
bbox = face.bbox.astype(int)
print(f"Detected face bbox: {bbox}")

# Expand bbox slightly to include full chin & jaw
pad_x = int((bbox[2] - bbox[0]) * 0.1)
pad_y = int((bbox[3] - bbox[1]) * 0.1)
x1 = max(0, bbox[0] - pad_x)
y1 = max(0, bbox[1] - pad_y)
x2 = min(w, bbox[2] + pad_x)
y2 = min(h, bbox[3] + pad_y)

face_crop = test_frame[y1:y2, x1:x2]
face_resized = cv2.resize(face_crop, (96, 96)).astype(np.float32) / 255.0

# Prepare vid input
masked = face_resized.copy()
masked[48:, :] = 0.0  # mask lower half
vid = np.concatenate([masked, face_resized], axis=2)  # (96, 96, 6)
vid = np.transpose(vid, (2, 0, 1))  # (6, 96, 96)
vid_batch = np.expand_dims(vid, axis=0).astype(np.float32)

# Mel chunk for frame at 35s
fps = 30.0
frame_idx = int(35.0 * fps)
# In Wav2Lip: mel_idx = int(frame_idx * (16000 / fps) / 200) -> 80 mel steps per second
# At 16000Hz, hop_size=200 -> 80 hops/sec. At 30fps -> 80/30 = 2.6667 hops/frame.
mel_idx = int(frame_idx * 80.0 / fps)
mel_chunk = mel[:, mel_idx : mel_idx + 16]
if mel_chunk.shape[1] < 16:
    mel_chunk = np.pad(mel_chunk, ((0, 0), (0, 16 - mel_chunk.shape[1])), mode='edge')
mel_batch = np.expand_dims(np.expand_dims(mel_chunk, axis=0), axis=0).astype(np.float32)

# Inference
pred = sess.run(None, {'source': mel_batch, 'target': vid_batch})[0]
pred_face = (np.transpose(pred[0], (1, 2, 0)) * 255.0).clip(0, 255).astype(np.uint8)

# Resize back
pred_face_orig = cv2.resize(pred_face, (x2 - x1, y2 - y1))

# Seamless feather blend for lower face only
mask = np.zeros((y2 - y1, x2 - x1), dtype=np.float32)
# Only blend the mouth/jaw area (from 50% down)
mask[int((y2 - y1) * 0.50):, :] = 1.0
mask = cv2.GaussianBlur(mask, (21, 21), 0)[:, :, np.newaxis]

blended = (pred_face_orig * mask + face_crop * (1.0 - mask)).astype(np.uint8)
res = test_frame.copy()
res[y1:y2, x1:x2] = blended

cv2.imwrite("out/wav2lip_test/gan_pred_96.jpg", pred_face)
cv2.imwrite("out/wav2lip_test/gan_res_35s.jpg", res)
print("SUCCESS: Saved out/wav2lip_test/gan_res_35s.jpg")
