// Checks every lang/*.json file against en.json. Usage: node check-translations.mjs [folder]
import fs from 'node:fs';
import path from 'node:path';

const dir = process.argv[2] || 'lang';
const placeholders = text => (text.match(/\{\{.*?\}\}/g) || []).sort().join(' ');
const tags = text => (text.match(/<[^>]*>?/g) || []).sort().join(' ');
let errors = 0;
const report = (file, message) => { errors++; console.log(`ERROR  ${file}: ${message}`); };

function read(file) {
  // A symbolic link could read or overwrite any file on the maintainer's machine.
  if (!fs.lstatSync(path.join(dir, file)).isFile()) { report(file, 'must be a normal file, not a link or a folder'); return null; }
  const source = fs.readFileSync(path.join(dir, file), 'utf8');
  let strings;
  try { strings = JSON.parse(source); } catch (error) {
    report(file, `the file is not valid JSON, often a missing comma or quote (${error.message})`);
    return null;
  }
  if (!strings || typeof strings !== 'object' || Array.isArray(strings)) {
    report(file, 'the file must be a list of "key": "text" lines between { and }');
    return null;
  }
  // JSON.parse silently keeps only the last copy of a repeated key.
  const seen = new Set();
  for (const [, key] of source.matchAll(/^\s*"([^"]+)"\s*:/gm)) {
    if (seen.has(key)) report(file, `${key} appears twice`);
    seen.add(key);
  }
  return strings;
}

if (!fs.lstatSync(dir).isDirectory()) { console.log(`ERROR  ${dir} must be a normal folder`); process.exit(1); }
const english = read('en.json');
if (english) {
  for (const file of fs.readdirSync(dir).sort()) {
    if (file === 'en.json') continue;
    if (!/^[a-z]{2,3}(-[a-z]{2,4})?\.json$/.test(file)) { report(file, 'name the file after the language code, for example it.json'); continue; }
    const strings = read(file);
    if (!strings) continue;
    let done = 0;
    for (const [key, text] of Object.entries(strings)) {
      if (!Object.hasOwn(english, key)) { report(file, `${key} does not exist in en.json`); continue; }
      if (typeof english[key] !== 'string') continue; // _meta: name and author of the file
      if (typeof text !== 'string') { report(file, `${key} must be a text between quotes`); continue; }
      if (!text.trim()) continue; // Empty text falls back to English on the site.
      done++;
      if (placeholders(text) !== placeholders(english[key])) report(file, `${key} must keep exactly: ${placeholders(english[key]) || 'no {{...}}'}`);
      if (tags(text) !== tags(english[key])) report(file, `${key} must keep exactly these tags: ${tags(english[key]) || 'none'}`);
      // Some texts end up inside HTML attributes, where a straight quote would close the attribute.
      if (text.includes('"') && !english[key].includes('"')) report(file, `${key} uses a straight quotation mark, please use curly ones such as \u201c \u201d`);
      if (/[^\P{Cc}\n]/u.test(text)) report(file, `${key} contains invisible control characters`);
      if (text.includes('\u2014')) report(file, `${key} uses a long dash, please use a normal hyphen (-)`);
    }
    console.log(`${file}: ${done} of ${Object.values(english).filter(text => typeof text === 'string').length} texts translated`);
  }
}
console.log(errors ? `\n${errors} problem(s) to fix.` : '\nAll good, thank you!');
process.exit(errors ? 1 : 0);
