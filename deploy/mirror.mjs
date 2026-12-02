// Copies validated, public SVG snapshots. No GitHub or SSH credentials are needed.
import { readFile, writeFile, mkdir, rename } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const args=process.argv.slice(2);
const option=name=>{const i=args.indexOf(name);return i<0?undefined:args[i+1];};
const destination=option('--destination');
if(!destination||!path.isAbsolute(destination)) throw new Error('--destination must be an absolute path.');
const stateFile=option('--state')||fileURLToPath(new URL('./mirror-state.json',import.meta.url));
const localSource=option('--source');
const dryRun=args.includes('--dry-run');
const expected=['hero','bcgn','onami','orbit','blainedeck','xlua','activity','languages'].flatMap(id=>['dark','light'].flatMap(theme=>[`${id}-${theme}.svg`,`${id}-mobile-${theme}.svg`]));
async function download(url) {
  const res=await fetch(url,{headers:{'User-Agent':'BCGN-profile-mirror','Accept':'application/vnd.github+json'},signal:AbortSignal.timeout(20000)});
  if(!res.ok) throw new Error(`Snapshot download returned HTTP ${res.status}.`);
  if(Number(res.headers.get('content-length'))>512000) throw new Error('Snapshot exceeds size limit.');
  const bytes=Buffer.from(await res.arrayBuffer());
  if(bytes.length>512000) throw new Error('Snapshot exceeds size limit.');
  return bytes;
}
let previous={};
try { previous=JSON.parse(await readFile(stateFile,'utf8')); } catch(e) { if(e.code!=='ENOENT') throw e; }
try {
  let revision='local-bootstrap';
  if(!localSource) {
    const ref=JSON.parse(await download('https://api.github.com/repos/Peter-Greek/peter-greek/git/ref/heads/main'));
    revision=ref.object?.sha;
    if(!/^[a-f0-9]{40}$/.test(revision||'')) throw new Error('Invalid source revision.');
  }
  const get=name=>localSource?readFile(path.join(localSource,name)):download(`https://raw.githubusercontent.com/Peter-Greek/peter-greek/${revision}/assets/${name}`);
  const manifest=JSON.parse(await get('manifest.json'));
  if(manifest.schema!==1||manifest.files?.length!==expected.length||!Number.isFinite(Date.parse(manifest.generatedAt))) throw new Error('Invalid snapshot manifest.');
  const names=manifest.files.map(f=>f.name);
  if(new Set(names).size!==expected.length||!expected.every(n=>names.includes(n))) throw new Error('Unexpected snapshot file list.');
  // Stage the entire set in memory before touching a working public asset.
  const validated=await Promise.all(manifest.files.map(async file=>{
    const bytes=await get(file.name);
    const hash=createHash('sha256').update(bytes).digest('hex');
    if(hash!==file.sha256) throw new Error(`Hash mismatch: ${file.name}`);
    const xml=bytes.toString('utf8');
    if(!xml.startsWith('<svg ')||!xml.trimEnd().endsWith('</svg>')||/<(?:script|foreignObject|image|use)\b|<!|\bon\w+\s*=|\bhref\s*=|url\s*\(/i.test(xml)) throw new Error(`Unsupported SVG content: ${file.name}`);
    return {name:file.name,bytes};
  }));
  if(dryRun) {console.log(`Validated ${validated.length} snapshots; no files written.`);process.exit(0);}
  await mkdir(destination,{recursive:true});
  for(const {name,bytes} of validated) {
    const target=path.join(destination,name);
    let current;try{current=await readFile(target);}catch(e){if(e.code!=='ENOENT')throw e;}
    if(current?.equals(bytes)) continue;
    await writeFile(target+'.tmp',bytes);await rename(target+'.tmp',target);
  }
  const state={sourceRevision:revision,generatedAt:manifest.generatedAt,lastSuccess:new Date().toISOString(),fileCount:validated.length};
  await mkdir(path.dirname(stateFile),{recursive:true});await writeFile(stateFile,JSON.stringify(state,null,2)+'\n');
  console.log(`Mirrored ${validated.length} verified snapshots from ${revision}.`);
} catch(error) {
  if(!dryRun) {
    await mkdir(path.dirname(stateFile),{recursive:true});
    await writeFile(stateFile,JSON.stringify({...previous,lastFailure:new Date().toISOString(),error:error.message},null,2)+'\n');
  }
  console.error(`Profile mirror failed; existing images are retained. ${error.message}`);
  process.exitCode=1;
}
