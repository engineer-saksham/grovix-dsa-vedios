const { execSync } = require('child_process');
const ffmpeg = 'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe';
const fs = require('fs');

// Let's extract 5 second chunks of audio to wav and inspect
const checkPoints = [0, 10, 20, 30, 40, 50, 58];
for (const cp of checkPoints) {
  try {
    execSync(`"${ffmpeg}" -y -ss ${cp} -t 5 -i public/audio/deeksha_narration.aac out/audio_test_${cp}.wav`, { stdio: 'ignore' });
  } catch (e) {}
}
console.log('Audio chunks extracted.');
