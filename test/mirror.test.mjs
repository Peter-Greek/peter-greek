import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,cp,readFile,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const root=fileURLToPath(new URL('../',import.meta.url));
test('the mirror retains every working asset if a download is corrupt or active SVG appears',async()=>{
  const temp=await mkdtemp(path.join(tmpdir(),'profile-mirror-'));
  try {
    const source=path.join(temp,'source'),destination=path.join(temp,'public'),state=path.join(temp,'state.json');
    await cp(path.join(root,'assets'),source,{recursive:true});
    const run=()=>spawnSync(process.execPath,[path.join(root,'deploy/mirror.mjs'),'--destination',destination,'--source',source,'--state',state],{encoding:'utf8'});
    const initial=run();assert.equal(initial.status,0,initial.stderr);
    const before=await readFile(path.join(destination,'hero-dark.svg'),'utf8');
    assert.equal(JSON.parse(await readFile(state,'utf8')).fileCount,32);
    await writeFile(path.join(source,'hero-dark.svg'),'<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>');
    const corrupt=run();assert.equal(corrupt.status,1);assert.match(corrupt.stderr,/Hash mismatch/);
    assert.equal(await readFile(path.join(destination,'hero-dark.svg'),'utf8'),before);
    const manifest=JSON.parse(await readFile(path.join(source,'manifest.json'),'utf8'));
    manifest.files.find(f=>f.name==='hero-dark.svg').sha256=createHash('sha256').update(await readFile(path.join(source,'hero-dark.svg'))).digest('hex');
    await writeFile(path.join(source,'manifest.json'),JSON.stringify(manifest));
    const active=run();assert.equal(active.status,1);assert.match(active.stderr,/Unsupported SVG/);
    assert.equal(await readFile(path.join(destination,'hero-dark.svg'),'utf8'),before);
    await cp(path.join(root,'assets'),source,{recursive:true,force:true});
    assert.equal(run().status,0);
    const recovered=JSON.parse(await readFile(state,'utf8'));
    assert.ok(recovered.lastSuccess);assert.equal(recovered.error,undefined);
  } finally {await rm(temp,{recursive:true,force:true});}
});
