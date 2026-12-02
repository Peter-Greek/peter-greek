import test from 'node:test';
import assert from 'node:assert/strict';
import {activityStats,languageShares,escapeXml} from '../scripts/render.mjs';
test('a quiet day today does not erase a streak through yesterday',()=>{
  const days=[{date:'2026-12-01',count:3},{date:'2026-12-02',count:0}];
  assert.deepEqual(activityStats(days,'2026-12-02'),{total:3,active:1,longest:1,current:1});
});
test('streaks stop at inactive or missing dates and exclude the future',()=>{
  const days=[{date:'2026-11-27',count:2},{date:'2026-11-28',count:2},{date:'2026-11-29',count:0},{date:'2026-12-01',count:4},{date:'2026-12-02',count:5},{date:'2026-12-03',count:99}];
  assert.deepEqual(activityStats(days,'2026-12-02'),{total:13,active:4,longest:2,current:2});
  assert.equal(activityStats([{date:'2026-11-29',count:3},{date:'2026-12-01',count:3}],'2026-12-02').longest,1);
});
test('all public code is represented when the tail is grouped as Other',()=>{
  const shares=languageShares({A:60,B:20,C:10,D:5,E:3,F:1,G:1});
  assert.equal(shares.length,6); assert.equal(shares.at(-1).name,'Other');
  assert.equal(shares.at(-1).bytes,2); assert.ok(Math.abs(shares.reduce((n,s)=>n+s.share,0)-1)<1e-12);
  assert.deepEqual(languageShares({}),[]);
});
test('labels cannot inject SVG markup',()=>assert.equal(escapeXml('C# & <code> "x"'), 'C# &amp; &lt;code&gt; &quot;x&quot;'));
