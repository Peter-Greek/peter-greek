import { monogram } from './logo.mjs';
import { meanderBorders } from './border.mjs';

const pottery = {
  bg: '#101010', panel: '#1c1714', ink: '#f0d8ca', muted: '#c8b1a6',
  line: '#49342a', accent: '#cd6539', logo: '#cd6539', mint: '#cd6539', purple: '#cd6539', faint: '#2b211b',
  heat: ['#905036', '#bd5a35', '#dd8557', '#f0b18c'],
  chart: ['#cd6539', '#e49a70', '#a94d31', '#efc8af', '#b7795c', '#f3ddd0'],
};
export const themes = {
  dark: { ...pottery },
  light: { ...pottery },
};
export const escapeXml = value => String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[ch]));
const text = (x, y, value, size, color, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" ${extra}>${escapeXml(value)}</text>`;
const line = (x1, y1, x2, y2, color) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${color}"/>`;
const mono = 'font-family="Consolas,DejaVu Sans Mono,monospace" letter-spacing="2"';
function svg(w, h, title, t, body) {
  const compact = !(w === 1000 && h === 360);
  const padding = compact ? 28 : 36;
  const height = h + padding * 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${height}" viewBox="0 0 ${w} ${height}" role="img" aria-label="${escapeXml(title)}"><title>${escapeXml(title)}</title><rect x="1" y="1" width="${w-2}" height="${height-2}" rx="18" fill="${t.bg}" stroke="${t.line}"/><g transform="translate(0 ${padding})" font-family="Arial,Helvetica,sans-serif">${body}</g>${meanderBorders(w,height,t.accent,compact)}</svg>\n`;
}
export function hero(t) {
  let grid = '';
  for (let x=640; x<1000; x+=32) for (let y=32; y<320; y+=32) grid += `<circle cx="${x}" cy="${y}" r="1" fill="${t.line}"/>`;
  return svg(1000, 360, 'Peter Greek — software engineer and founder', t,
    grid + text(44, 44, 'PETER-GREEK / ENGINEER & FOUNDER', 13, t.accent, mono) +
    text(40, 135, 'Peter Greek.', 78, t.ink, 'font-weight="700" letter-spacing="-4"') +
    text(44, 190, 'From native runtimes', 28, t.muted) + text(44, 225, 'to online communities.', 28, t.muted) +
    line(44, 268, 590, 268, t.line) + text(44, 304, 'SYSTEMS', 12, t.mint, mono) + text(170, 304, 'TOOLS', 12, t.mint, mono) + text(273, 304, 'COMMUNITIES', 12, t.mint, mono) +
    text(44, 332, 'M.S. COMPUTER SCIENCE / WILLIAM & MARY', 11, t.muted, mono) + monogram(t, 622, 43, .95));
}
export function bcgn(t) {
  return svg(1000, 226, 'BCGN / BCRP — founder and lead engineer since 2018', t,
    `<rect x="1" y="1" width="8" height="224" rx="3" fill="${t.accent}"/>` +
    text(36, 37, 'FLAGSHIP / FOUNDER & LEAD ENGINEER', 12, t.accent, mono) +
    text(34, 91, 'BCGN / BCRP', 43, t.ink, 'font-weight="700" letter-spacing="-1"') +
    text(36, 131, 'A living community. Years of building behind it.', 22, t.muted) +
    text(36, 185, 'GAMEPLAY  /  WEB PLATFORMS  /  PRODUCTION TOOLS', 12, t.mint, mono) +
    `<path d="M778 45H939V181H778Z M815 45V181 M778 91H939 M778 136H939" fill="none" stroke="${t.line}"/>` +
    text(834, 87, '2018', 32, t.ink, 'font-weight="700"') + text(834, 119, 'to today', 15, t.muted) + text(834, 163, 'bcgn.net ↗', 14, t.accent));
}
const projects = {
  onami: { name: 'oNami', label: 'INDEPENDENT / OPEN SOURCE', description: ['Study with less friction.', 'Anki imports. FSRS reviews. Your data stays local.'], stack: 'ELECTRON / REACT / TYPESCRIPT / SQLITE', color: 'mint', icon: 'cards', cta: 'Explore the code ↗' },
  orbit: { name: 'Orbit Chat', label: 'COLLABORATIVE / OPEN SOURCE', description: ['Private conversations, built for desktop.', 'My work: recovery, authentication & chat controls.'], stack: 'ELECTRON / TYPESCRIPT / NESTJS / POSTGRESQL', color: 'purple', icon: 'orbit', cta: 'Explore the code ↗' },
  blainedeck: { name: 'BlaineDeck', label: 'DEVELOPER TOOLS / INVITE ONLY', description: ['Take your coding agents with you.', 'Resume sessions, run shell commands and follow live output from your phone.'], stack: 'C# / .NET / WINUI 3 / KOTLIN / COMPOSE', color: 'accent', icon: 'deck', cta: 'View on GitHub ↗' },
  // The deployed BCGN mirror requires the original xlua filenames in its manifest.
  xlua: { name: 'BlaineLink', label: 'SOCIAL GAMING / PRIVATE BETA', description: ['Switch games with your friends.', 'See what they’re playing, chat and join their server from one launcher.'], stack: 'C++ / LUA / PYTHON / DIRECT3D 11 / CHROMIUM', color: 'mint', icon: 'link', cta: 'Visit BlaineLink ↗' },
};
function projectIcon(type, color, t) {
  let body;
  if (type === 'cards') body = `<rect x="5" y="5" width="98" height="112" rx="12" transform="rotate(-12 54 61)" stroke="${t.line}"/><rect x="24" y="16" width="98" height="112" rx="12" fill="${t.panel}"/><path d="M46 48H97M46 63H84M46 95L58 106L88 80"/>`;
  if (type === 'orbit') body = `<path d="M10 22H115V91H70L44 112V91H10Z" fill="${t.panel}" stroke-linejoin="round"/><ellipse cx="65" cy="57" rx="37" ry="13" transform="rotate(-30 65 57)"/><circle cx="65" cy="57" r="5" fill="${color}"/>`;
  if (type === 'deck') body = `<rect x="26" y="0" width="76" height="130" rx="14" fill="${t.panel}"/><path d="M53 13H75M54 116H75"/>${[0,1,2,3,4,5].map(i=>`<rect x="${39+(i%2)*29}" y="${35+Math.floor(i/2)*23}" width="20" height="15" rx="3" fill="${i===0?color:'none'}"/>`).join('')}`;
  if (type === 'link') body = `<rect x="5" y="5" width="118" height="118" rx="30" fill="${t.panel}" stroke="${t.line}"/><g stroke-width="6"><rect x="18" y="40" width="56" height="36" rx="18" transform="rotate(-30 46 58)"/><rect x="54" y="52" width="56" height="36" rx="18" transform="rotate(-30 82 70)"/></g>`;
  return `<g transform="translate(825 51)" fill="none" stroke="${color}" stroke-width="3">${body}</g>`;
}
export function project(id, t) {
  const p=projects[id], c=t[p.color];
  return svg(1000, 234, `${p.name} — ${p.description.join(' ')}`, t,
    text(34, 36, p.label, 11, c, mono) + text(32, 86, p.name, 40, t.ink, 'font-weight="700" letter-spacing="-1"') +
    text(34, 126, p.description[0], 23, t.ink) + text(34, 156, p.description[1], 19, t.muted) +
    line(34, 181, 770, 181, t.line) + text(34, 211, p.stack, 10, c, mono) +
    (id==='blainedeck'||id==='xlua' ? text(889,211,p.cta,14,t.muted,'text-anchor="middle"') : text(815,211,p.cta,11,t.muted)) +
    projectIcon(p.icon,c,t));
}
export function activityStats(days, today) {
  const sorted = [...days].filter(d=>d.date<=today).sort((a,b)=>a.date.localeCompare(b.date));
  let longest=0, run=0, previous;
  for (const d of sorted) {
    const contiguous = previous && (Date.parse(d.date)-Date.parse(previous))===86400000;
    run = d.count>0 ? (contiguous ? run+1 : 1) : 0;
    longest=Math.max(longest,run); previous=d.date;
  }
  let current=0;
  const byDate = new Map(sorted.map(d=>[d.date,d.count]));
  let cursor = new Date(`${today}T12:00:00Z`);
  if (!byDate.get(today)) cursor.setUTCDate(cursor.getUTCDate()-1);
  while (byDate.get(cursor.toISOString().slice(0,10))>0) { current++; cursor.setUTCDate(cursor.getUTCDate()-1); }
  return { total: sorted.reduce((n,d)=>n+d.count,0), active: sorted.filter(d=>d.count>0).length, longest, current };
}
function heatColor(days,t) {
  const counts=days.filter(d=>d.count>0).map(d=>d.count).sort((a,b)=>a-b);
  const cuts=[.25,.5,.75].map(q=>counts[Math.floor((counts.length-1)*q)]??0);
  return count=>count===0?t.faint:t.heat[count<=cuts[0]?0:count<=cuts[1]?1:count<=cuts[2]?2:3];
}
export function activity(data,t) {
  const s=activityStats(data.days,data.date), w=1000;
  let body=text(34,39,'THE PRACTICE / PAST 365 DAYS',12,t.accent,mono);
  const vals=[[s.total.toLocaleString('en-US'),'contributions'],[s.active,'active days'],[`${s.current} days`,'current streak'],[`${s.longest} days`,'longest streak in period']];
  vals.forEach(([v,label],i)=> { body+=text(34+i*245,98,v,38,t.ink,'font-weight="700"')+text(34+i*245,127,label,15,t.muted); });
  const startDay=new Date(data.days[0].date+'T12:00:00Z').getUTCDay();
  const colorFor=heatColor(data.days,t);
  const columns=Math.ceil((startDay+data.days.length)/7), step=Math.min(17,930/columns), box=step-4;
  const months=new Set();
  data.days.forEach((d,i)=>{
    const index=startDay+i, col=Math.floor(index/7), row=index%7;
    body+=`<rect x="${34+col*step}" y="${177+row*step}" width="${box}" height="${box}" rx="2" fill="${colorFor(d.count)}"><title>${d.date}: ${d.count} contributions</title></rect>`;
    const month=d.date.slice(0,7);
    if (!months.has(month) && (d.date.endsWith('-01')||i===0)) {
      months.add(month);
      if(col<columns-2) body+=text(34+col*step,164,new Date(d.date+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',timeZone:'UTC'}),11,t.muted);
    }
  });
  body+=text(34,328,`${data.days[0].date} — ${data.date} · GitHub contribution calendar`,11,t.muted)+text(34,350,'Current streak includes yesterday while today is still in progress.',11,t.muted)+text(758,350,`UPDATED ${data.date}`,10,t.accent,mono);
  return svg(w,374,'GitHub contributions during the past 365 days',t,body);
}
export function languageShares(languages) {
  const sorted=Object.entries(languages).sort((a,b)=>b[1]-a[1]);
  const entries=sorted.slice(0,5), other=sorted.slice(5).reduce((n,[,v])=>n+v,0);
  if(other) entries.push(['Other',other]);
  const total=entries.reduce((n,[,v])=>n+v,0);
  return entries.map(([name,bytes])=>({name,bytes,share:total?bytes/total:0}));
}
export function languages(data,t) {
  const shares=languageShares(data.languages), colors=t.chart;
  let body=text(34,36,'PUBLIC CODE / LANGUAGE MIX',12,t.accent,mono)+text(34,72,`${data.publicRepoCount} public, owned repositories · forks excluded`,18,t.muted),offset=34;
  shares.forEach((item,i)=>{const width=item.share*932; body+=`<rect x="${offset}" y="98" width="${width}" height="12" fill="${colors[i]}"/>`; offset+=width;});
  shares.forEach((item,i)=>{const x=34+(i%3)*316,y=146+Math.floor(i/3)*31; body+=`<circle cx="${x+4}" cy="${y-5}" r="4" fill="${colors[i]}"/>`+text(x+18,y,`${item.name}  ${(item.share*100).toFixed(1)}%`,15,t.ink);});
  body+=text(34,213,'By code size, not time spent. Private and organization projects are not represented.',12,t.muted);
  return svg(1000,238,'Languages by code size in public owned non-fork repositories',t,body);
}

// Compact layouts are separate assets so text stays readable inside GitHub's
// mobile README rather than shrinking a desktop card to phone width.
export function mobile(id, t, data) {
  if(id==='hero') return svg(600,390,'Peter Greek — software engineer and founder',t,
    text(26,36,'PETER-GREEK / ENGINEER & FOUNDER',12,t.accent,mono)+
    text(24,113,'Peter Greek.',64,t.ink,'font-weight="700" letter-spacing="-3"')+
    text(26,163,'From native runtimes',25,t.muted)+text(26,197,'to online communities.',25,t.muted)+
    line(26,227,574,227,t.line)+text(26,272,'SYSTEMS / TOOLS / COMMUNITIES',13,t.mint,mono)+
    text(26,315,'M.S. Computer Science',19,t.ink)+text(26,345,'William & Mary',19,t.muted)+monogram(t,430,266,.4));
  if(id==='bcgn') return svg(600,272,'BCGN / BCRP — founder and lead engineer since 2018',t,
    `<rect x="1" y="1" width="7" height="270" rx="3" fill="${t.accent}"/>`+
    text(26,34,'FOUNDER & LEAD ENGINEER / SINCE 2018',11,t.accent,mono)+
    text(24,94,'BCGN / BCRP',43,t.ink,'font-weight="700"')+
    text(26,139,'A living community.',24,t.muted)+text(26,171,'Years of building behind it.',24,t.muted)+
    text(26,222,'GAMEPLAY / WEB / PRODUCTION TOOLS',11,t.mint,mono));
  if(projects[id]) {
    const p=projects[id],c=t[p.color];
    const lines={
      onami:['Study with less friction.','Anki imports. FSRS spaced repetition.','Your data stays local.'],
      orbit:['Private conversations, built for desktop.','My work: account recovery,','authentication & chat controls.'],
      blainedeck:[p.description[0],'Resume sessions, run shell commands','and follow live output from your phone.'],
      xlua:[p.description[0],'See what they’re playing, chat and join','their server from one launcher.'],
    }[id];
    return svg(600,290,`${p.name} — ${p.description.join(' ')}`,t,
      text(26,34,p.label,11,c,mono)+text(24,91,p.name,43,t.ink,'font-weight="700"')+
      text(26,135,lines[0],23,t.ink)+text(26,169,lines[1],21,t.muted)+text(26,199,lines[2],21,t.muted)+
      line(26,225,574,225,t.line)+text(26,262,p.stack,9,c,mono)+
      (id==='blainedeck'||id==='xlua' ? text(573,262,p.cta,15,t.muted,'text-anchor="end"') : ''));
  }
  if(id==='activity') {
    const s=activityStats(data.days,data.date);
    let body=text(26,33,'THE PRACTICE / PAST 365 DAYS',12,t.accent,mono);
    [[s.total.toLocaleString('en-US'),'contributions'],[s.active,'active days'],[`${s.current} days`,'current streak'],[`${s.longest} days`,'longest in this period']].forEach(([v,label],i)=>{
      const x=26+(i%2)*286,y=91+Math.floor(i/2)*90;
      body+=text(x,y,v,38,t.ink,'font-weight="700"')+text(x,y+27,label,19,t.muted);
    });
    const startDay=new Date(data.days[0].date+'T12:00:00Z').getUTCDay(),colorFor=heatColor(data.days,t);
    const step=548/Math.ceil((startDay+data.days.length)/7);
    data.days.forEach((d,i)=>{const n=startDay+i;body+=`<rect x="${26+Math.floor(n/7)*step}" y="${242+n%7*step}" width="${step-2}" height="${step-2}" rx="1" fill="${colorFor(d.count)}"/>`;});
    body+=text(26,348,`GitHub calendar · refreshed ${data.date}`,15,t.muted)+text(26,377,'Current streak may end yesterday.',15,t.muted);
    return svg(600,402,'GitHub contributions during the past 365 days',t,body);
  }
  if(id==='languages') {
    const shares=languageShares(data.languages),colors=t.chart;
    let body=text(26,33,'PUBLIC CODE / LANGUAGE MIX',12,t.accent,mono)+text(26,69,`${data.publicRepoCount} owned repos · forks excluded`,21,t.muted),offset=26;
    shares.forEach((item,i)=>{const width=item.share*548;body+=`<rect x="${offset}" y="95" width="${width}" height="12" fill="${colors[i]}"/>`;offset+=width;});
    shares.forEach((item,i)=>{const x=26+(i%2)*286,y=148+Math.floor(i/2)*35;body+=`<circle cx="${x+4}" cy="${y-6}" r="4" fill="${colors[i]}"/>`+text(x+17,y,`${item.name} ${(item.share*100).toFixed(1)}%`,19,t.ink);});
    body+=text(26,260,'By code size; public, personal repositories only.',15,t.muted)+text(26,284,'Private and organization work is excluded.',15,t.muted);
    return svg(600,308,'Languages by code size in public owned non-fork repositories',t,body);
  }
  throw new Error(`Unknown compact asset ${id}`);
}
