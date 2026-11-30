const { execSync } = require('child_process');
const ffmpeg = 'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe';
try {
  execSync(`"${ffmpeg}" -i "public/audio/deeksha_narration.aac" 2> audio_info.txt`);
} catch (e) {
  // ffmpeg returns exit code 1 when no output file specified
}
const fs = require('fs');
console.log(fs.readFileSync('audio_info.txt', 'utf8'));
