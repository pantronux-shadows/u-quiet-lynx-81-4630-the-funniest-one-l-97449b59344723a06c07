import fs from 'node:fs';
import path from 'node:path';

const excuse = "I put your birthday in my calendar under 'expired dairy product' and my spam filter deleted it.";

let outDir = '/output';
try {
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }
  // test writability
  const testFile = path.join(outDir, '.test');
  fs.writeFileSync(testFile, 'test');
  fs.unlinkSync(testFile);
} catch (e) {
  outDir = './output';
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }
}

fs.writeFileSync(path.join(outDir, 'entry.txt'), excuse + '\n', 'utf8');
console.log("Wrote entry to", path.join(outDir, 'entry.txt'), ":", excuse);
