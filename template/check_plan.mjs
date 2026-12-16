// Static bug check of the scene plan: order, lengths, caption size, chapters, assets.
import fs from 'fs';
const src = fs.readFileSync('src/plan.ts', 'utf8');
const types = [...fs.readFileSync('src/Scenes.tsx', 'utf8').matchAll(/^\s+(\w+): \w+,?/gm)].map(m => m[1]);
const scenesMap = fs.readFileSync('src/Scenes.tsx', 'utf8').split('export const SCENES')[1];
const beats = [...src.matchAll(/^\s+\[([\d.]+), '(\w+)', (\{.*?\})(?:, '(.*?)')?\],?$/gm)].map(m => ({t: +m[1], type: m[2], props: m[3], cap: m[4]}));
const END = +src.match(/END = ([\d.]+)/)[1];
let errs = [], warns = [];
beats.forEach((b, i) => {
  const next = i + 1 < beats.length ? beats[i + 1].t : END;
  const d = next - b.t;
  if (!scenesMap.includes(`${b.type}:`)) errs.push(`#${i} unknown type ${b.type}`);
  if (d <= 0) errs.push(`#${i} at ${b.t}s not after previous`);
  else if (d < 3.5) warns.push(`#${i} ${b.type} only ${d.toFixed(1)}s`);
  else if (d > 30) warns.push(`#${i} ${b.type} long ${d.toFixed(1)}s`);
  if (b.cap && b.cap.split(/\s+/).length > 8) warns.push(`#${i} caption long: "${b.cap}"`);
  const pm = b.props.match(/panel: (\d+)/); if (pm && !fs.existsSync(`public/panel${pm[1].padStart(2, '0')}.jpg`)) errs.push(`#${i} missing panel ${pm[1]}`);
});
const total = beats.length;
console.log(`${total} scenes, ${(END / 60).toFixed(1)} min, avg ${(END / total).toFixed(1)}s per scene`);
console.log(errs.length ? 'ERRORS:\n' + errs.join('\n') : 'No errors');
console.log(warns.length ? 'Warnings:\n' + warns.join('\n') : 'No warnings');
