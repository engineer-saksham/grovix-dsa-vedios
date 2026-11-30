import subprocess

FFMPEG = r"C:\Users\saksh\AppData\Local\Python\pythoncore-3.14-64\Lib\site-packages\imageio_ffmpeg\binaries\ffmpeg-win-x86_64-v9.0.2.exe"

in_file = "audio_v2/test_hi-IN-MadhurNeural.mp3"
out_file = "audio_v2/test_tight.wav"

# Filter: remove excessive leading/trailing/internal silences + atempo=1.25
cmd = [
    FFMPEG, "-y", "-i", in_file,
    "-af", "silenceremove=start_periods=1:start_duration=0.02:start_threshold=-40dB:stop_periods=-1:stop_duration=0.15:stop_threshold=-38dB,atempo=1.25",
    out_file
]
subprocess.run(cmd)

cmd_probe = [FFMPEG, "-i", out_file]
res = subprocess.run(cmd_probe, stderr=subprocess.PIPE, text=True)
for line in res.stderr.splitlines():
    if "Duration:" in line:
        print("Tightened duration:", line.strip())
