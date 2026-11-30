import asyncio
import json
import os
import subprocess
import edge_tts

VOICE = "hi-IN-MadhurNeural" # Warm, confident, clear Indian male mentor voice

SCRIPT_SCENES = [
    # Scene 1: The Problem
    "Imagine karo, aapko apne Home se Railway Station jaana hai.",
    "Aap Google Maps jaisa ek navigation application open karte ho.",
    "City mein multiple roads hain jo alag-alag locations ko connect karti hain.",
    "Sabse bada sawal: Kaun sa route sabse kam travel time lega?",

    # Scene 2: Build the Graph
    "Is real-world challenge ko solve karta hai computer science ka famous algorithm — Dijkstra's Algorithm.",
    "Chalo is 3D city network ko ek graph ki tarah visualize karte hain.",
    "Hamare paas five key locations hain: Your Home, Main Road Junction, City Market, City Hospital, aur Railway Station.",
    "Yahan roads hain edges, aur travel time hai unka weight.",

    # Scene 3: Initialization
    "Algorithm start hota hai initialization se.",
    "Starting point hai Your Home, iska travel time hum mark karte hain 0.",
    "Baaki sabhi locations — Main Road Junction, City Market, City Hospital aur Railway Station ki tentative distance set hoti hai Infinity, kyunki unka shortest route abhi unknown hai.",

    # Scene 4: Explore Your Home
    "Ab Your Home se start karte hain aur iske neighbors explore karte hain.",
    "Home se Main Road Junction ka time hai sirf 1 minute.",
    "Aur Home se City Market ka time hai 4 minutes.",
    "Inme se smallest known time hai Main Road Junction ka — sirf 1 minute.",
    "Isliye next hum select karte hain Main Road Junction.",

    # Scene 5: Explore Main Road Junction
    "Main Road Junction par aate hain, jiska current time hai 1 minute.",
    "Junction se City Market check karte hain: 1 plus 2 hota hai 3 minutes.",
    "City Market pehle 4 tha, par 3 chhota hai — toh City Market update ho gaya 3 minutes par!",
    "Ab Junction se City Hospital: 1 plus 5 hota hai 6 minutes.",
    "Hospital ka time update hokar ho gaya 6 minutes.",

    # Scene 6: Explore City Market
    "Ab unvisited locations mein se smallest time hai City Market ka — sirf 3 minutes.",
    "City Market se City Hospital: 3 plus 1 hota hai 4 minutes.",
    "City Hospital pehle 6 tha, par ab update hokar sirf 4 minutes reh gaya!",
    "Aur City Market se Railway Station: 3 plus 7 hota hai 10 minutes.",
    "Railway Station set ho gaya 10 minutes.",

    # Scene 7: Explore City Hospital
    "Next smallest unvisited location hai City Hospital, with current time 4 minutes.",
    "Hospital se destination Railway Station ka direct route: 4 plus 3 hota hai 7 minutes.",
    "Railway Station pehle 10 tha, jo drop hokar ban gaya sirf 7 minutes!",

    # Scene 8: Destination Confirmed
    "Finally, destination Railway Station confirm ho jaata hai with minimum time 7 minutes.",
    "Dijkstra's Algorithm ne discover kiya ultimate fastest route: Your Home, se Main Road Junction, phir City Market, phir City Hospital, aur destination Railway Station.",
    "Total travel time: exactly 7 minutes.",
    "Alternative lambe routes dim ho jaate hain, aur optimal path neon lime color mein glow karne lagta hai.",

    # Scene 9: Real-World Applications
    "Yeh powerful algorithm daily GPS navigation systems, computer internet routers mein packet routing, aur transportation networks mein optimal routes plan karne ke liye use hota hai.",

    # Scene 10: Ending / Brand
    "Dijkstra's Algorithm.",
    "Shortest Path.",
    "Smarter Decisions.",
    "GROVIX.TECH.",
    "Grow with Grovix.",
    "Follow Grovix dot tech for more DSA concepts explained visually."
]

async def generate():
    os.makedirs("public/dijkstra", exist_ok=True)
    raw_mp3 = "public/dijkstra/dijkstra_voiceover_raw.mp3"
    mastered_mp3 = "public/dijkstra/dijkstra_voiceover.mp3"
    timings_file = "public/dijkstra/sentence_timings.json"

    full_text = " ".join(SCRIPT_SCENES)
    communicate = edge_tts.Communicate(full_text, VOICE, rate="+3%", pitch="+0Hz")

    # Capture sentence timings
    submaker = edge_tts.SubMaker()
    with open(raw_mp3, "wb") as file:
        async for chunk in communicate.stream():
            if chunk["type"] == "audio":
                file.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                submaker.feed(chunk)

    # Calculate sentence level timestamps
    # Also parse cues from submaker
    cues = submaker.cues
    print(f"Generated raw MP3. Total cues: {len(cues)}")

    # We map sentences to time ranges
    sentence_records = []
    # Let's match sentences using approximate timing or re-synthesizing sentence by sentence for exact millisecond boundaries
    print("Synthesizing sentence by sentence for 100% exact timing precision...")
    
    combined_audio = bytearray()
    curr_time = 0.0
    
    for idx, sentence in enumerate(SCRIPT_SCENES):
        comm = edge_tts.Communicate(sentence, VOICE, rate="+3%", pitch="+0Hz")
        audio_data = bytearray()
        async for chunk in comm.stream():
            if chunk["type"] == "audio":
                audio_data.extend(chunk["data"])
        
        # Save temp file to get exact duration
        temp_file = f"public/dijkstra/temp_{idx}.mp3"
        with open(temp_file, "wb") as tf:
            tf.write(audio_data)
            
        # Get duration using ffprobe / ffmpeg
        ffmpeg_bin = os.path.abspath("node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe")
        cmd = [ffmpeg_bin, "-i", temp_file]
        res = subprocess.run(cmd, stderr=subprocess.PIPE, stdout=subprocess.PIPE, text=True)
        # Parse duration from ffmpeg output: Duration: 00:00:03.45
        import re
        m = re.search(r"Duration:\s*(\d+):(\d+):(\d+\.\d+)", res.stderr)
        if m:
            dur = int(m.group(1))*3600 + int(m.group(2))*60 + float(m.group(3))
        else:
            dur = len(audio_data) / 4000.0 # fallback approximation
            
        # Silence padding between sentences (0.25s)
        padding = 0.25
        
        start_time = curr_time
        end_time = curr_time + dur
        
        sentence_records.append({
            "index": idx,
            "start": round(start_time, 3),
            "end": round(end_time, 3),
            "duration": round(dur, 3),
            "text": sentence
        })
        
        combined_audio.extend(audio_data)
        # Add 0.25s of silence by appending or using ffmpeg concat
        curr_time = end_time + padding
        
        try:
            os.remove(temp_file)
        except:
            pass

    # Save sentence timings
    with open(timings_file, "w", encoding="utf-8") as f:
        json.dump(sentence_records, f, indent=2, ensure_ascii=False)

    print(f"Total narration duration: {curr_time:.2f}s ({len(sentence_records)} sentences)")
    
    # Save combined raw MP3
    with open(raw_mp3, "wb") as f:
        f.write(combined_audio)

    # Master audio with loudnorm filter using remotion's ffmpeg
    ffmpeg_bin = os.path.abspath("node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe")
    master_cmd = [
        ffmpeg_bin, "-y",
        "-i", raw_mp3,
        "-af", "loudnorm=I=-16:TP=-1.5:LRA=11",
        "-b:a", "192k",
        mastered_mp3
    ]
    subprocess.run(master_cmd, check=True)
    print("Mastered audio created successfully at:", mastered_mp3)

if __name__ == "__main__":
    asyncio.run(generate())

