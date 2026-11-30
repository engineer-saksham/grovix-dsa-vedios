import os
import cv2
import insightface
from insightface.app import FaceAnalysis

print("Initializing FaceAnalysis...")
# ctx_id=-1 uses CPU, ctx_id=0 uses GPU
app = FaceAnalysis(name='buffalo_l', providers=['CUDAExecutionProvider', 'CPUExecutionProvider'])
app.prepare(ctx_id=0, det_size=(640, 640))

model_path = os.path.abspath("models/inswapper_128.onnx")
print(f"Loading swapper model from {model_path}...")
swapper = insightface.model_zoo.get_model(model_path, download=False, providers=['CUDAExecutionProvider', 'CPUExecutionProvider'])

# Load Dada ji source face
source_path = os.path.abspath("public/images/deeksha/dada_ji.jpg")
source_img = cv2.imread(source_path)
source_faces = app.get(source_img)
if not source_faces:
    print("Error: No face found in source image!")
    exit(1)
source_face = source_faces[0]
print(f"Found source face for Dada ji: bbox={source_face.bbox}")

# Test on reference video frame: ref_15s.jpg (Dada ji on stairs)
test_target_path = os.path.abspath("out/reference_frames/ref_15s.jpg")
target_img = cv2.imread(test_target_path)
target_faces = app.get(target_img)
print(f"Found {len(target_faces)} face(s) in target frame.")

res = target_img.copy()
for face in target_faces:
    res = swapper.get(res, face, source_face, paste_back=True)

out_path = os.path.abspath("out/test_faceswap_dada_15s.jpg")
cv2.imwrite(out_path, res)
print(f"Face swap successfully saved to {out_path}!")
