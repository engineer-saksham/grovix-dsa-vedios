import asyncio
import json
import os
import subprocess
import re
import edge_tts

VOICE = "hi-IN-MadhurNeural"

SCENES_NARRATION = [
    # Scene 1: Opening Hook
    "Jab bhi aap apne smartphone par navigation app open karte ho aur destination enter karte ho, aapke samne instantly multiple routes display hote hain.",
    "Lekin screen ke peeche, computer kaise decide karta hai sabse fastest rasta?",
    "Welcome to Dijkstra's Algorithm — Real-World Applications.",

    # Scene 2: Navigation Systems
    "Sabse pehla aur powerful application hai Navigation Systems mein.",
    "City roads par delivery vehicles aur cars ke liye hazaron road intersections hote hain.",
    "Shortest-path algorithms live travel cost aur distance calculate karke sabse efficient route select karte hain.",
    "Isse travel time minimize hota hai aur daily commute faster banta hai.",

    # Scene 3: Computer Networks
    "Dusra critical application hai global Computer Networks aur Internet Routing mein.",
    "Routers ke beech data packets transmit karne ke liye OSPF — yaani Open Shortest Path First protocol use hota hai.",
    "OSPF Dijkstra's algorithm use karke billions of network paths mein se lowest-delay route calculate karta hai.",
    "Jisse internet traffic high speed par smoothly flow karta hai.",

    # Scene 4: Robotics and Autonomous Systems
    "Teesra major application hai Robotics aur Autonomous Systems mein.",
    "Modern smart warehouses mein hazaron Autonomous Mobile Robots storage shelves ke beech navigate karte hain.",
    "Shortest-path algorithms robots ko obstacle-free aur minimum-distance path provide karte hain.",
    "Jisse automated parcel sorting aur warehouse logistics super efficient bante hain.",

    # Scene 5: Logistics and Transportation
    "Chautha sector hai Logistics and Transportation.",
    "Distribution centres se hazaron delivery trucks aur freight networks travel cost aur fuel optimize karte hain.",
    "Airline route planning aur cargo fleets shortest-path logic use karke millions of dollars save karti hain.",

    # Scene 6: Final Branding
    "City navigation se lekar internet routers aur autonomous robots tak.",
    "Dijkstra's Algorithm is powering real-world technology.",
    "Dijkstra's Algorithm. Powering Real-World Technology.",
    "Grovix Infotech. Grow with Grovix.",
    "Follow Grovix dot tech for more technology insights."
]

async def generate():
    os.makedirs("public/dijkstra", exist_ok=True)
    raw_mp3 = "public/dijkstra/rw_voiceover_raw.mp3"
    mastered_mp3 = "public/dijkstra/real_world_voiceover.mp3"
    timings_file = "public/dijkstra/rw_sentence_timings.json"
    ffmpeg_bin = os.path.abspath("node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe")

    sentence_records = []
    combined_audio = bytearray()
    curr_time = 0.0

    print("Generating sentence-by-sentence audio for Real-World Applications...")

    for idx, sentence in enumerate(SCENES_NARRATION):
        comm = edge_tts.Communicate(sentence, VOICE, rate="+4%", pitch="+0Hz")
        audio_data = bytearray()
        async for chunk in comm.stream():
            if chunk["type"] == "audio":
                audio_data.extend(chunk["data"])

        temp_file = f"public/dijkstra/rw_temp_{idx}.mp3"
        with open(temp_file, "wb") as tf:
            tf.write(audio_data)

        # Get exact duration using ffmpeg
        cmd = [ffmpeg_bin, "-i", temp_file]
        res = subprocess.run(cmd, stderr=subprocess.PIPE, stdout=subprocess.PIPE, text=True)
        m = re.search(r"Duration:\s*(\d+):(\d+):(\d+\.\d+)", res.stderr)
        if m:
            dur = int(m.group(1))*3600 + int(m.group(2))*60 + float(m.group(3))
        else:
            dur = len(audio_data) / 4000.0

        padding = 0.28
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
        curr_time = end_time + padding

        try:
            os.remove(temp_file)
        except:
            pass

    # Save timings
    with open(timings_file, "w", encoding="utf-8") as f:
        json.dump(sentence_records, f, indent=2, ensure_ascii=False)

    print(f"Total duration: {curr_time:.2f}s ({len(sentence_records)} sentences)")

    with open(raw_mp3, "wb") as f:
        f.write(combined_audio)

    # Master with loudnorm
    master_cmd = [
        ffmpeg_bin, "-y",
        "-i", raw_mp3,
        "-af", "loudnorm=I=-16:TP=-1.5:LRA=11",
        "-b:a", "192k",
        mastered_mp3
    ]
    subprocess.run(master_cmd, check=True)
    print("Mastered real-world audio saved to:", mastered_mp3)

if __name__ == "__main__":
    asyncio.run(generate())

