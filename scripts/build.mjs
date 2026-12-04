import { mkdir, readFile, writeFile, rename } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { themes, hero, bcgn, project, activity, languages, mobile } from './render.mjs';
import { logoSvg } from './logo.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const date=new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
async function fetchData() {
  const token=process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
  if(!token) throw new Error('GH_TOKEN or GITHUB_TOKEN is required. Use --snapshot to render the saved public data offline.');
  const query=`query($after: String) { user(login: "Peter-Greek") {
    contributionsCollection { contributionCalendar { weeks { contributionDays { date contributionCount } } } }
    repositories(first:100, after:$after, privacy:PUBLIC, isFork:false, ownerAffiliations:OWNER) {
      pageInfo { hasNextPage endCursor }
      nodes { languages(first:100) { edges { size node { name } } } }
    }
  } }`;
  const repos=[],days=[];
  let after=null;
  do {
    const response=await fetch('https://api.github.com/graphql',{method:'POST',headers:{Authorization:`Bearer ${token}`,'Content-Type':'application/json','User-Agent':'Peter-Greek-profile'},body:JSON.stringify({query,variables:{after}}),signal:AbortSignal.timeout(30000)});
    if(!response.ok) throw new Error(`GitHub returned HTTP ${response.status}; previous snapshots are preserved.`);
    const result=await response.json();
    if(result.errors) throw new Error(`GitHub query failed: ${result.errors.map(e=>e.message).join('; ')}`);
    const user=result.data?.user;
    if(!user) throw new Error('GitHub user missing.');
    if(!days.length) days.push(...user.contributionsCollection.contributionCalendar.weeks.flatMap(w=>w.contributionDays).map(d=>({date:d.date,count:d.contributionCount})));
    repos.push(...user.repositories.nodes);
    after=user.repositories.pageInfo.hasNextPage?user.repositories.pageInfo.endCursor:null;
  } while(after);
  const first=new Date(`${date}T12:00:00Z`); first.setUTCDate(first.getUTCDate()-364);
  const firstDate=first.toISOString().slice(0,10);
  const filtered=days.filter(d=>d.date>=firstDate&&d.date<=date);
  if(filtered.length!==365 || filtered.some(d=>!Number.isInteger(d.count)||d.count<0)) throw new Error('Expected 365 valid contribution days; previous snapshots are preserved.');
  const code={};
  for(const repo of repos) for(const edge of repo.languages.edges) code[edge.node.name]=(code[edge.node.name]||0)+edge.size;
  if(!Object.keys(code).length) throw new Error('Public language data was empty; previous snapshots are preserved.');
  return {date,generatedAt:new Date().toISOString(),days:filtered,publicRepoCount:repos.length,languages:code};
}
const offline=process.argv.includes('--snapshot');
// All API calls complete before a single snapshot is replaced.
const data=offline?JSON.parse(await readFile(root+'data/public-github.json','utf8')):await fetchData();
const assets={};
for(const [name,t] of Object.entries(themes)) {
  assets[`hero-${name}.svg`]=hero(t); assets[`bcgn-${name}.svg`]=bcgn(t);
  for(const id of ['onami','orbit','blainedeck','xlua']) assets[`${id}-${name}.svg`]=project(id,t);
  assets[`activity-${name}.svg`]=activity(data,t); assets[`languages-${name}.svg`]=languages(data,t);
  for(const id of ['hero','bcgn','onami','orbit','blainedeck','xlua','activity','languages']) assets[`${id}-mobile-${name}.svg`]=mobile(id,t,data);
}
const files=Object.entries(assets).map(([name,content])=>({name,sha256:createHash('sha256').update(content).digest('hex')}));
const manifest={schema:1,generatedAt:data.generatedAt,files};
await mkdir(root+'assets',{recursive:true}); await mkdir(root+'data',{recursive:true});
await mkdir(root+'brand',{recursive:true});
for(const [name,ink] of Object.entries({dark:'#cd6539',light:'#101010'})) await writeFile(root+`brand/pg-${name}.svg`,logoSvg({ink}));
for(const [name,content] of Object.entries(assets)) { await writeFile(root+`assets/${name}.tmp`,content); await rename(root+`assets/${name}.tmp`,root+`assets/${name}`); }
await writeFile(root+'assets/manifest.json',JSON.stringify(manifest,null,2)+'\n');
if(!offline) await writeFile(root+'data/public-github.json',JSON.stringify(data,null,2)+'\n');
const readme=await readFile(root+'README.md','utf8');
const revision=data.generatedAt.replace(/\D/g,'').slice(0,12);
// Artwork changes need fresh image-proxy URLs even when rendering saved data.
const artRevision=createHash('sha256').update(JSON.stringify(files)).digest('hex').slice(0,10);
const withArtwork=readme.replace(/(assets\/(?:hero|bcgn|onami|orbit|blainedeck|xlua)(?:-mobile)?-(?:dark|light)\.svg)(?:\?v=[\w-]+)?/g,`$1?v=${artRevision}`);
await writeFile(root+'README.md',withArtwork.replace(/(https:\/\/bcgn\.net\/img\/github-profile\/[a-z-]+\.svg)\?v=[\w-]+/g,`$1?v=${revision}-${artRevision}`));
console.log(`Built ${files.length} SVG assets from ${data.date} public-profile data.`);
