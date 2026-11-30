import os
import urllib.request
import sys

models_dir = os.path.abspath("models")
os.makedirs(models_dir, exist_ok=True)

model_path = os.path.join(models_dir, "inswapper_128.onnx")
url = "https://huggingface.co/ezioruan/inswapper_128.onnx/resolve/main/inswapper_128.onnx"

if not os.path.exists(model_path) or os.path.getsize(model_path) < 500000000:
    print(f"Downloading inswapper_128.onnx to {model_path}...")
    def reporthook(blocknum, blocksize, totalsize):
        readsofar = blocknum * blocksize
        if totalsize > 0:
            percent = readsofar * 1e2 / totalsize
            s = f"\rProgress: {percent:.1f}% ({readsofar//1048576}MB / {totalsize//1048576}MB)"
            sys.stdout.write(s)
            sys.stdout.flush()
    urllib.request.urlretrieve(url, model_path, reporthook)
    print("\nDownload complete!")
else:
    print("inswapper_128.onnx already exists!")

print("File size:", os.path.getsize(model_path))
