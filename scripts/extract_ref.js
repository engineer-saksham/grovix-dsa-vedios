const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const ffmpeg = path.resolve('node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe');
const video = 'C:/Users/saksh/.gemini/antigravity/brain/05e0d1aa-a6c1-4cae-b5f5-774ae5147bf0/.user_uploaded/media_1795517533119_0a509fb5.mp4';
const outDir = path.resolve('out/reference_frames');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const times = [0, 4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60];
for (const t of times) {
  const pad = String(t).padStart(2, '0');
  const outPath = path.join(outDir, `t_${pad}s.jpg`);
  execSync(`"${ffmpeg}" -y -ss ${t} -i "${video}" -vframes 1 "${outPath}"`, { stdio: 'ignore' });
}
console.log('All timestamps extracted successfully.');
