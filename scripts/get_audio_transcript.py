import whisper

model = whisper.load_model('base')
res = model.transcribe('public/audio/garima_deeksha_audio.mp3', language='hi')
for seg in res['segments']:
    print(f"{seg['start']:.2f}s - {seg['end']:.2f}s: {seg['text']}")
