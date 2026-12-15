import * as fs from 'node:fs';
// Every leaf keeps the address of the path that led to it, so rows stay comparable.

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

let inName = '';
for (const name of fs.readdirSync(inDir)) {
  if (name.endsWith('.in')) { inName = name; break; }
}
const rows = JSON.parse(fs.readFileSync(inDir + '/' + inName, 'utf8'));

const needsQuote = /[",\n\r]/;
const colIndex = Object.create(null);
const colNames = [];
const rowIdx = [];
const rowCells = [];

function escapeField(s) {
  return needsQuote.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function walk(obj, prefix, idx, cells) {
  const keys = Object.keys(obj);
  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];
    const name = prefix === '' ? key : prefix + '.' + key;
    const v = obj[key];
    if (v === null) {
      let c = colIndex[name];
      if (c === undefined) { c = colNames.length; colIndex[name] = c; colNames.push(name); }
      idx.push(c);
      cells.push('');
    } else if (typeof v === 'object') {
      if (Array.isArray(v)) {
        let c = colIndex[name];
        if (c === undefined) { c = colNames.length; colIndex[name] = c; colNames.push(name); }
        idx.push(c);
        cells.push(escapeField(JSON.stringify(v)));
      } else {
        walk(v, name, idx, cells);
      }
    } else if (typeof v === 'string') {
      let c = colIndex[name];
      if (c === undefined) { c = colNames.length; colIndex[name] = c; colNames.push(name); }
      idx.push(c);
      cells.push(escapeField(v));
    } else {
      let c = colIndex[name];
      if (c === undefined) { c = colNames.length; colIndex[name] = c; colNames.push(name); }
      idx.push(c);
      cells.push(String(v));
    }
  }
}

for (let r = 0; r < rows.length; r++) {
  const idx = [];
  const cells = [];
  walk(rows[r], '', idx, cells);
  rowIdx.push(idx);
  rowCells.push(cells);
}

const sorted = colNames.slice().sort();
const ncol = sorted.length;
const remap = new Array(ncol);
for (let i = 0; i < ncol; i++) remap[colIndex[sorted[i]]] = i;

const fd = fs.openSync(outDir + '/' + inName.slice(0, -3) + '.out', 'w');
let parts = [];
let partsLen = 0;
function emit(line) {
  parts.push(line);
  partsLen += line.length + 1;
  if (partsLen >= 65536) {
    fs.writeSync(fd, parts.join('\n') + '\n');
    parts = [];
    partsLen = 0;
  }
}

const header = new Array(ncol);
for (let i = 0; i < ncol; i++) header[i] = escapeField(sorted[i]);
emit(header.join(','));

const lineCells = new Array(ncol).fill('');
for (let r = 0; r < rowIdx.length; r++) {
  const idx = rowIdx[r];
  const cells = rowCells[r];
  for (let i = 0; i < idx.length; i++) lineCells[remap[idx[i]]] = cells[i];
  emit(lineCells.join(','));
  for (let i = 0; i < idx.length; i++) lineCells[remap[idx[i]]] = '';
}
if (parts.length) fs.writeSync(fd, parts.join('\n') + '\n');
fs.closeSync(fd);
