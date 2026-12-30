// Puts content files into review requests:  node scripts/gemini-bundle.mjs <outDir> <prefix> file...
// Writes <outDir>/<prefix>1.txt, <prefix>2.txt, ... of at most MAX characters each.
import fs from 'node:fs';
const MAX = 30000;
const intro = `You are a strict senior editor reviewing pages for a website of kids' songs, stories and videos. Readers are parents and teachers on phones, arriving from Google. House rules: full lyrics only for public-domain songs (protected songs get a summary and at most one short line), no invented facts, no medical advice, no screen time advice for under-2s. The writers cannot watch the videos, and the block between --- lines is internal data: do not comment on either.

For EACH page answer in exactly this shape, at most 90 words per page, no praise:
PAGE <file name> — <overall score out of 10, one decimal>
ERRORS: claims you are confident are factually wrong, quoted, with the correct fact. Write "none" if none.
FIXES: at most 2 concrete edits that would raise the score most.`;

const [outDir, prefix, ...files] = process.argv.slice(2);
let part = intro;
let n = 0;
let count = 0;
const flush = () => {
  if (!count) return;
  fs.writeFileSync(`${outDir}/${prefix}${++n}.txt`, part);
  console.log(`${prefix}${n}.txt: ${count} pages, ${part.length} chars`);
  part = intro;
  count = 0;
};
for (const file of files) {
  const text = fs.readFileSync(file, 'utf8').replace(/,?\s*"check":\s*\[[\s\S]*?\]\s*(?=[,}])/, '').replace(/\n## Sources[\s\S]*$/, '');
  const page = `\n\n===== ${file.split('/').pop()} =====\n${text}`;
  if (part.length + page.length > MAX) flush();
  part += page;
  count++;
}
flush();
