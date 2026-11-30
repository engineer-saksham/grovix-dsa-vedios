import cv2
import os

video_path = os.path.abspath("C:/Users/saksh/.gemini/antigravity/brain/05e0d1aa-a6c1-4cae-b5f5-774ae5147bf0/.user_uploaded/media_1795517533119_0a509fb5.mp4")
cap = cv2.VideoCapture(video_path)
fps = cap.get(cv2.CAP_PROP_FPS)
total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
duration = total_frames / fps
print(f"FPS: {fps}, Total frames: {total_frames}, Duration: {duration:.2f}s")

out_dir = os.path.abspath("out/scene_inspection")
os.makedirs(out_dir, exist_ok=True)

for sec in range(0, int(duration) + 1, 3):
    frame_idx = min(int(sec * fps), total_frames - 1)
    cap.set(cv2.CAP_PROP_POS_FRAMES, frame_idx)
    ret, frame = cap.read()
    if ret:
        cv2.imwrite(os.path.join(out_dir, f"frame_{sec:02d}s.jpg"), frame)

cap.release()
print("Saved inspection frames.")
