import os
import shutil
import subprocess

src = "out/Grovix_RAG_System_Design_Master.mp4"
downloads = r"C:\Users\saksh\Downloads\Grovix_RAG_System_Design_Master.mp4"
desktop = r"C:\Users\saksh\Desktop\Grovix_RAG_System_Design_Master.mp4"

print(f"Master file size: {os.path.getsize(src):,} bytes")

shutil.copyfile(src, downloads)
print(f"Copied to Downloads: {os.path.getsize(downloads):,} bytes")

shutil.copyfile(src, desktop)
print(f"Copied to Desktop: {os.path.getsize(desktop):,} bytes")

out_dir = "out/grovix_rag_verification"
os.makedirs(out_dir, exist_ok=True)

ffmpeg = "node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe"

timestamps = [
    ("00:00:08", "frame_08s_hook.jpg"),
    ("00:00:25", "frame_25s_extraction.jpg"),
    ("00:00:45", "frame_45s_chunking.jpg"),
    ("00:01:05", "frame_65s_embeddings.jpg"),
    ("00:01:18", "frame_78s_vectordb.jpg"),
    ("00:01:32", "frame_92s_similarity.jpg"),
    ("00:01:46", "frame_106s_prompt_llm.jpg"),
    ("00:01:54", "frame_114s_outro_grovix.jpg"),
]

for ts, filename in timestamps:
    out_path = os.path.join(out_dir, filename)
    cmd = [ffmpeg, "-y", "-ss", ts, "-i", src, "-vframes", "1", out_path]
    subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    if os.path.exists(out_path):
        print(f"Extracted {filename} ({os.path.getsize(out_path):,} bytes)")

print("All done!")
