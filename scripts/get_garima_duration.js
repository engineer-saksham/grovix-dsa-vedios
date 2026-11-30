const { execSync } = require('child_process');
const fs = require('fs');
const ffmpeg = 'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe';
try {
  execSync(`"${ffmpeg}" -i "public/audio/garima_deeksha_audio.mp3" 2> garima_audio_info.txt`);
} catch (e) {}
console.log(fs.readFileSync('garima_audio_info.txt', 'utf8'));
