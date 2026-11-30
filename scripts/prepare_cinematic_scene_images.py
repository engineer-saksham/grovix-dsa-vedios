import os
import cv2
import insightface
from insightface.app import FaceAnalysis

def main():
    print("Preparing 100% consistent face-swapped scene images...")
    providers = ['DmlExecutionProvider', 'CPUExecutionProvider']
    app = FaceAnalysis(name='buffalo_l', providers=providers)
    app.prepare(ctx_id=0, det_size=(640, 640))
    swapper = insightface.model_zoo.get_model('models/inswapper_128.onnx', download=False, providers=providers)
    
    garima_ref = cv2.imread('public/images/deeksha/garima.jpg')
    garima_face = app.get(garima_ref)[0]
    
    dada_ref = cv2.imread('public/images/deeksha/dada_ji.jpg')
    dada_face = app.get(dada_ref)[0]
    
    os.makedirs('out/cinematic_scenes', exist_ok=True)
    
    # 1. Scene 2: Garima Emotional Reaction
    s2_path = 'C:/Users/saksh/.gemini/antigravity/brain/05e0d1aa-a6c1-4cae-b5f5-774ae5147bf0/garima_reaction_emotional_1795773058839.jpg'
    img_s2 = cv2.imread(s2_path)
    faces_s2 = app.get(img_s2)
    if faces_s2:
        img_s2 = swapper.get(img_s2, faces_s2[0], garima_face, paste_back=True)
    cv2.imwrite('out/cinematic_scenes/scene2_garima_reaction.jpg', img_s2)
    print("Scene 2 Garima reaction prepared.")
    
    # 2. Scene 3: Meeting Two-shot
    s3_path = 'C:/Users/saksh/.gemini/antigravity/brain/05e0d1aa-a6c1-4cae-b5f5-774ae5147bf0/dada_garima_arrival_twoshot_1795773071010.jpg'
    img_s3 = cv2.imread(s3_path)
    faces_s3 = app.get(img_s3)
    for f in faces_s3:
        cx = (f.bbox[0] + f.bbox[2]) / 2
        if cx < 380: # girl on left
            img_s3 = swapper.get(img_s3, f, garima_face, paste_back=True)
        else: # grandfather on right
            img_s3 = swapper.get(img_s3, f, dada_face, paste_back=True)
    cv2.imwrite('out/cinematic_scenes/scene3_meeting_twoshot.jpg', img_s3)
    print("Scene 3 Meeting two-shot prepared.")
    
    # 3. Scene 6: Final Peace Two-shot
    s6_path = 'C:/Users/saksh/.gemini/antigravity/brain/05e0d1aa-a6c1-4cae-b5f5-774ae5147bf0/dada_garima_final_peace_1795773101372.jpg'
    img_s6 = cv2.imread(s6_path)
    faces_s6 = app.get(img_s6)
    for f in faces_s6:
        cx = (f.bbox[0] + f.bbox[2]) / 2
        if cx < 380: # girl on left
            img_s6 = swapper.get(img_s6, f, garima_face, paste_back=True)
        else: # grandfather on right
            img_s6 = swapper.get(img_s6, f, dada_face, paste_back=True)
    cv2.imwrite('out/cinematic_scenes/scene6_final_peace.jpg', img_s6)
    print("Scene 6 Final peace prepared.")
    print("All scene images prepared successfully!")

if __name__ == "__main__":
    main()
