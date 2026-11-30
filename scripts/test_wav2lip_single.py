import os
import sys
import cv2
import numpy as np
import onnxruntime
import soundfile as sf
import librosa

# Check audio and wav2lip model
model_path = os.path.abspath("tools/wav2lip-onnx-HQ/checkpoints/wav2lip.onnx")
sess = onnxruntime.InferenceSession(model_path, providers=['DmlExecutionProvider', 'CPUExecutionProvider'])

# Load audio
audio_path = os.path.abspath("public/audio/garima_deeksha_audio.mp3")
wav, sr = librosa.load(audio_path, sr=16000)
print(f"Loaded audio: {len(wav)} samples ({len(wav)/16000:.2f}s) @ 16kHz")

# Compute mel spectrogram according to Wav2Lip standards
# Wav2Lip standard params:
# n_fft=800, hop_length=200, win_length=800, num_mels=80, fmin=55, fmax=7600
mel = librosa.feature.melspectrogram(
    y=wav, sr=16000, n_fft=800, hop_length=200, win_length=800,
    n_mels=80, fmin=55, fmax=7600
)
mel_db = librosa.power_to_db(mel, ref=np.max)
# Normalize to [-4, 4] or standard [-1, 1] range as per Wav2Lip hparams:
# hp.min_level_db = -100, hp.ref_level_db = 20, max_abs_value = 4.
mel_norm = np.clip((2 * 4.0) * ((mel_db - (-100.0)) / 100.0) - 4.0, -4.0, 4.0)
print(f"Mel shape: {mel_norm.shape}")

# Test on frame 35s (Dada ji speaking on stage)
test_frame = cv2.imread(os.path.abspath("out/final_verify_35s.jpg"))
h, w, _ = test_frame.shape

# Face bounding box around Dada ji in frame 35s
# From our earlier detection: center around (372, 219), size ~120x164
# Let's crop face around (x1, y1, x2, y2)
x1, y1, x2, y2 = 300, 130, 440, 310
face = test_frame[y1:y2, x1:x2]
face_resized = cv2.resize(face, (96, 96)).astype(np.float32) / 255.0

# Prepare vid input
masked = face_resized.copy()
masked[48:, :] = 0.0  # mask lower half (mouth)
vid = np.concatenate([masked, face_resized], axis=2)  # (96, 96, 6)
vid = np.transpose(vid, (2, 0, 1))  # (6, 96, 96)
vid_batch = np.expand_dims(vid, axis=0).astype(np.float32)

# Pick mel slice at 35.0 seconds
fps = 30.0
frame_idx = int(35.0 * fps)
mel_idx = int(frame_idx * (16000 / fps) / 200)
mel_chunk = mel_norm[:, mel_idx : mel_idx + 16]
if mel_chunk.shape[1] < 16:
    mel_chunk = np.pad(mel_chunk, ((0, 0), (0, 16 - mel_chunk.shape[1])), mode='edge')
mel_batch = np.expand_dims(np.expand_dims(mel_chunk, axis=0), axis=0).astype(np.float32)

# Run Inference
pred = sess.run(None, {'mel': mel_batch, 'vid': vid_batch})[0]
pred_face = (np.transpose(pred[0], (1, 2, 0)) * 255.0).clip(0, 255).astype(np.uint8)

# Resize back and blend into test frame
pred_face_orig = cv2.resize(pred_face, (x2 - x1, y2 - y1))

# Create smooth feather mask for lower face
mask = np.zeros((y2 - y1, x2 - x1), dtype=np.float32)
mask[int((y2 - y1) * 0.48):, :] = 1.0
mask = cv2.GaussianBlur(mask, (15, 15), 0)[:, :, np.newaxis]

blended_face = (pred_face_orig * mask + face * (1.0 - mask)).astype(np.uint8)
res_frame = test_frame.copy()
res_frame[y1:y2, x1:x2] = blended_face

os.makedirs("out/wav2lip_test", exist_ok=True)
cv2.imwrite("out/wav2lip_test/pred_face_96.jpg", pred_face)
cv2.imwrite("out/wav2lip_test/res_frame_35s.jpg", res_frame)
print("SUCCESS: Saved out/wav2lip_test/res_frame_35s.jpg")
