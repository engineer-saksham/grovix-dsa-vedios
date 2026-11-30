import os
import cv2
import insightface
from insightface.app import FaceAnalysis

app = FaceAnalysis(name='buffalo_l', providers=['CPUExecutionProvider'])
app.prepare(ctx_id=0, det_size=(640, 640))

model_path = os.path.abspath("models/inswapper_128.onnx")
swapper = insightface.model_zoo.get_model(model_path, download=False, providers=['CPUExecutionProvider'])

# Load Dada ji face
dada_img = cv2.imread(os.path.abspath("public/images/deeksha/dada_ji.jpg"))
dada_face = app.get(dada_img)[0]

# Load Garima face
garima_img = cv2.imread(os.path.abspath("public/images/deeksha/garima.jpg"))
garima_face = app.get(garima_img)[0]

# Test 1: Stage talking (ref_30s.jpg)
stage_img = cv2.imread(os.path.abspath("out/reference_frames/ref_30s.jpg"))
stage_faces = app.get(stage_img)
res_stage = stage_img.copy()
for f in stage_faces:
    res_stage = swapper.get(res_stage, f, dada_face, paste_back=True)
cv2.imwrite(os.path.abspath("out/test_faceswap_dada_30s.jpg"), res_stage)
print("Stage test saved.")

# Test 2: Blessing scene (ref_54s.jpg)
bless_img = cv2.imread(os.path.abspath("out/reference_frames/ref_54s.jpg"))
bless_faces = app.get(bless_img)
print(f"Blessing frame found {len(bless_faces)} faces.")
# Sort faces by x coordinate: left is bride, center is grandfather, right is groom
bless_faces = sorted(bless_faces, key=lambda f: f.bbox[0])

res_bless = bless_img.copy()
for i, f in enumerate(bless_faces):
    x_center = (f.bbox[0] + f.bbox[2]) / 2
    print(f"Face {i}: x_center={x_center}, bbox={f.bbox}")
    # Center face is the grandfather
    if 200 < x_center < 500 and f.bbox[1] < 500:
        res_bless = swapper.get(res_bless, f, dada_face, paste_back=True)
    # Left face is the bride / girl
    elif x_center < 300:
        res_bless = swapper.get(res_bless, f, garima_face, paste_back=True)

cv2.imwrite(os.path.abspath("out/test_faceswap_blessing_54s.jpg"), res_bless)
print("Blessing test saved.")
