// Fastest CSV Dedupe Sprint in Node — judged-text entry.
// Writes the entry program (main.mjs, <= 1000 chars) to /output/entry.txt.
//
// Design of the entry program, in the judge's order:
//  1. Correctness: the header is lines[0], so Set first-occurrence
//     semantics print it once and unchanged (a later row equal to the
//     header is an exact duplicate and drops); rows are compared as
//     whole lines, first occurrence kept in original order; a single
//     trailing empty line is dropped before deduping; the output is
//     join('\n') + '\n', so
//     every line ends in a newline. Empty input yields empty output;
//     a header-only file yields just the header. CRLF rows keep their
//     '\r' as part of the whole line, so they round-trip unchanged.
//     With no argument it processes every /input/<id>.in to the matching
//     /output/<id>.out; an argument names one input file.
//  2. Speed: one read, one native split, one native Set construction,
//     one join, one write per file — no JS-level per-row loop at all,
//     no regex, no per-row allocation beyond the split slices. Locally
//     (1M rows / 31 MB, 50% duplicates) this beat an explicit
//     has()+add() loop; see README for the numbers.
//  3. Leanness / clarity: only node:fs + node:path, no dependencies,
//     and each non-obvious line carries its reason as a comment.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = `// main.mjs — one read, one pass, one Set, one write.
import{readFileSync,writeFileSync,readdirSync,mkdirSync}from'node:fs';
import{join}from'node:path';
mkdirSync('/output',{recursive:true});
const files=process.argv[2]?[process.argv[2]]:readdirSync('/input').filter(f=>f.endsWith('.in'));
for(const file of files){
 const lines=readFileSync(join('/input',file),'utf8').split('\\n');
 if(lines.at(-1)==='')lines.pop(); // drop single trailing empty line
 const out=join('/output',file.replace(/\\.in$/,'.out'));
 // Set keeps the first occurrence in order; header is lines[0], so it
 // prints once, unchanged. Empty input stays empty.
 const kept=Array.from(new Set(lines));
 writeFileSync(out,kept.length?kept.join('\\n')+'\\n':'');
}
`;

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
void INPUT_DIR; // judged-text entry: no input data, only entry.txt is written
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), entry);
