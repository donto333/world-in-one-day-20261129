import { writeFileSync } from 'node:fs';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);
const path = (d, fill, stroke = 'none', width = 2) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
const rect = (x,y,w,h,fill,r=0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const circle = (x,y,r,fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const svg = (w,h,body) => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${body}</svg>`;
const label = (x,y,value,size=12,fill='#152a38') =>
  `<text x="${x}" y="${y}" font-family="Segoe UI, Arial" font-weight="700" font-size="${size}" fill="${fill}">${esc(value)}</text>`;
const ink='#152a38', cream='#fbf4df', gold='#ffc46c', red='#a74338', blue='#287197', teal='#387e72';
const waves = (x,y,n) => Array.from({length:n}, (_,i) =>
  path(`M${x+i*26} ${y}q6 -5 13 0t13 0`, 'none','#a3d2cc',1.5)).join('');

const parties = [['PP',132,'#246b98'],['Vox',52,'#477a36'],['PSOE',116,'#ae423a'],['Others',50,'#77746e']];
const seats = [25,31,37,43,49,51,55,59].flatMap((count,row) =>
  Array.from({length:count}, (_,i) => ({ angle: Math.PI*i/(count-1), r:34+row*7.6 })))
  .sort((a,b) => a.angle-b.angle || b.r-a.r);
const threshold = (seats[175].angle + seats[176].angle)/2;
const point = (r,a) => [96-r*Math.cos(a),99-r*Math.sin(a)];
const hemicycle = svg(308,119,rect(0,0,308,119,'#f0e9d8') +
  seats.map(({angle,r},i) => {
    const color=parties[i<132?0:i<184?1:i<300?2:3][2];
    return circle(...point(r,angle).map(v=>v.toFixed(2)),1.65,color);
  }).join('') +
  path(`M${point(89,threshold).join(' ')}L${point(97,threshold).join(' ')}`, 'none',ink,2) +
  label(108,13,'176 majority',11) + label(70,94,'350 seats',13) +
  parties.map(([name,count,color],i) =>
    circle(212,28+i*22,4.5,color)+label(223,32+i*22,`${name} ${count}`,13)).join(''));

// Hand-drawn border and coast in longitude and latitude, including Crimea.
const ukraineBorder = [
  [22.1,48.4],[22.7,49.1],[23.7,50.5],[24,51.5],[25,51.9],[26.5,51.9],
  [27.6,51.6],[29,51.6],[30.6,51.5],[30.9,52],[32.2,52.3],[33.2,52.3],
  [34.3,51.8],[34.3,51.3],[35.4,50.4],[36.6,50.3],[37.4,50.4],[38,49.9],
  [38.4,49.9],[38.2,49.6],[39.6,49.2],[40.1,48.8],[39.7,48.4],[39.9,47.9],
  [38.8,47.9],[38.2,47.1],[37.4,47.1],[36.8,46.7],[35.1,46.2],[35.5,45.7],
  [36.5,45.4],[36.4,45.1],[35.6,45.0],[34.8,44.8],[34.1,44.4],[33.4,44.6],
  [33.5,45.2],[32.8,45.4],[33.2,45.8],[33.8,46.1],[33,46.1],[32.1,46.3],
  [31.7,46.6],[30.7,46.5],[30.1,46.0],[29.6,45.2],[28.9,45.3],[28.2,45.5],
  [28.9,46],[29.9,46.4],[29.4,47.9],[28,48.4],[27.5,48.5],[26.6,48.2],
  [25.2,47.8],[24,47.9],[23,48.1],
];
const ukrainePoint = (lon,lat) => [26+(lon-22)*13.5,14+(52.5-lat)*11.4];
const ukrainePath = 'M'+ukraineBorder.map(pair=>ukrainePoint(...pair).join(' ')).join('L')+'Z';
const frontPath = 'M'+[[37.9,49.1],[37.7,48.7],[37.5,48.5],[37.4,48.1],[37,47.9],
  [36.6,47.6],[35.8,47.5],[35.2,47.4],[34.7,47.5],[34.1,47.2],[33.6,46.8]]
  .map(pair=>ukrainePoint(...pair).join(' ')).join('L');
const ukraine = svg(308,119,rect(0,0,308,119,'#d7e2de') +
  '<defs><clipPath id="ukraine-outline">'+path(ukrainePath,'#fff')+'</clipPath></defs>' +
  '<g clip-path="url(#ukraine-outline)">'+rect(0,0,308,119,'#efc373')+rect(0,0,308,55,blue)+'</g>' +
  path(ukrainePath,'none',ink,1.6)+path(frontPath,'none',red,3) +
  label(91,50,'UKRAINE',16,'#fff')+path('M238 88l-10-16','none',red,1.5)+
  rect(213,90,84,20,red,3)+label(221,104,'FRONT LINE',11,'#fff'));

const saudi = svg(308,119,rect(0,0,308,119,'#1c3845') +
  circle(245,50,38,'#36525b') +
  path('M0 101L38 89 72 98 110 88 148 100 195 91 238 98 279 88 308 99V119H0Z','#b38358') +
  path('M177 98V84h11V68h10v27h13V63l7-19 8 19v32h12V76h18v21h11V83h19v15Z','#f7d8a6') +
  path('M26 95Q65 17 153 34','none',gold,3) +
  path('M286 14Q227 7 165 32','none','#e6e9dc',2) +
  path('M150 27l14 10-17 4 4-6Z',gold) +
  path('M163 19v8m0 16v8m-16-16h8m16 0h8m-26-11 6 6m9 9 6 6m0-21-6 6m-9 9-6 6','none','#fff3d8',2) +
  rect(236,92,61,19,ink,3)+label(243,106,'RIYADH',12,'#fff'));

const medium = (bg,body) => svg(230,64,rect(0,0,230,64,bg)+body);
const art = [
  hemicycle, ukraine, saudi,
  medium('#275461', waves(0,51,9)+waves(13,59,8) +
    path('M23 35h121l-15 14H39Z',gold)+rect(35,25,27,11,cream)+rect(40,18,13,7,cream) +
    path('M67 33h55m-48 0v-5h43v5','none',cream,1.5) +
    path('M179 37v-8m6 10 5-6m-3 12h8m-10 6 5 6m-11-4v8m-6-10-5 6m3-12h-8m10-6-5-6','none',gold,2.4) +
    circle(179,45,9,ink)+circle(177,42,2.5,'#77a3a6') +
    rect(133,6,90,18,cream,3)+label(141,19,'UNVERIFIED',11)),
  medium('#e8e0cc',
    rect(26,18,20,35,teal,4)+rect(184,18,20,35,red,4) +
    path('M36 55V44q0-10 10-10h13q10 0 12 12l11 9ZM194 55V44q0-10-10-10h-13q-10 0-12 12l-11 9Z',ink) +
    circle(55,25,8,ink)+circle(175,25,8,ink) +
    rect(69,47,92,8,'#a56f50',3)+rect(81,54,5,7,'#744d3b')+rect(144,54,5,7,'#744d3b') +
    path('M109 32h-7a4 4 0 0 0 0 8h5m14-8h7a4 4 0 0 1 0 8h-5m-12 2 3-4m3-5 3-4','none',red,2) +
    rect(83,6,64,17,ink,3)+label(92,18,'NO DEAL',11,'#fff')),
  medium('#eadbc9',rect(19,15,35,35,red,5)+rect(33,22,7,21,'#fff')+rect(26,29,21,7,'#fff') +
    rect(70,26,69,32,ink,3)+rect(81,31,47,3,'#afc3c4') +
    path('M91 7l21 1 9 21H89Z',cream) +
    [0,1,2,3].map(i=>{
      const x=154+(i%2)*32,y=10+Math.floor(i/2)*24;
      return rect(x,y,23,19,i<2?'#d7e6d9':'#f0d2c6',3) +
        (i<2?path('M'+(x+6)+' '+(y+9)+'l4 4 6-7','none','#276056',2):
          path('M'+(x+8)+' '+(y+6)+'l7 7m0-7-7 7','none',red,2));
    }).join('')),
  medium('#cddbd2',rect(49,13,47,41,ink,5)+path('M49 23h47m-47 21h47','none','#9fb3a7',2)+path('M72 24c-7 9-9 12-9 16a9 9 0 0 0 18 0c0-4-2-7-9-16Z',gold)+rect(126,12,56,43,cream,5)+rect(126,12,56,13,teal,4)+label(138,44,'JUNE',12)),
  medium('#37434a',path('M0 55l36-30 24 14 26-29 34 28 20-15 47 31 43-22v32H0Z','#657272')+
    path('M84 51q5-22 25-22t25 22Z',gold)+rect(78,48,62,6,cream,3)+rect(105,32,9,13,'#e59a49',2)+path('M151 53l12-13 15 4 6 12h-32Z',ink)),
  medium('#306b78',waves(3,52,8)+waves(18,60,8)+path('M128 8l25-3 15 3 17-1 16 3 4 6-8 7-15 2-16-3-14 2-21-4Z','#efd6a5')+label(149,19,'CRETE',11)+
    path('M41 40q39 8 87-5l-15 14H57Z',gold)+[60,74,88,102].map(x=>circle(x,36,3.7,cream)).join('')+
    path('M92 22q15-10 29-8m-5-5 6 5-4 5','none','#f8e8be',1.5)),
  medium('#233e55',circle(175,16,9,'#e8cf9d')+path('M0 62q96-22 230-5v7H0Z','#437c8c')+
    path('M106 41L97 61l12-5 9-15Z',gold)+path('M105 40l14-25 13-7-1 15-15 25Z',cream)+path('M107 32l-9 4-3 10 12-5m10 1 2 11 9-8 1-11',blue)+circle(121,24,3,blue)+circle(57,15,1.6,cream)+circle(151,34,1.5,cream)),
  medium('#cedbe0',path('M20 32a11 11 0 0 1 9-11 14 14 0 0 1 26-4 10 10 0 0 1 13 10h8a6 6 0 0 1 0 12H26a7 7 0 0 1-6-7Z','#5e788a')+
    path('M43 41l-7 10m22-10-7 10m22-10-7 10','none',blue,2)+
    path('M99 31l26 1-12-17 8-1 23 18 42-2q12 1 9 7l-50 3-20 13-8-1 10-12-23-2-10-12Z',ink)),
];

const stories = [
  ['Madrid · Spain',"Spain's right wins majority",'PP 132 + Vox 52 = 184 of 350 seats.','Sánchez concedes; turnout ~79%; no coalition yet.','NEAR-FINAL','France 24 / Interior Ministry'],
  ['Ukraine','Zelensky open to ceasefire','Halt at current line; annexations not recognised.','Russian strikes kill 3+, Ukrainian officials say.','Moscow claims it downed 1,017 Ukrainian drones.','REPORTED','Al Jazeera via NewsLantern'],
  ['Saudi Arabia · Yemen','Saudi coalition hits Houthis','It says it intercepted missiles, one aimed at Riyadh.','Houthis threaten Jeddah and Red Sea ports.','Pakistan says it will send troops.','REPORTED','CNBC'],
  ['Strait of Hormuz','Iran claims tanker mine hits','Guard navy says two tankers hit.','Another report cites one burning tanker.','CLAIM','Middle East Eye'],
  ['Israel','Unity talks end without deal','Netanyahu–Eisenkot talks last ~2 hours.','Neither bloc has 61 of 120 seats.','REPORTED','Gulf News'],
  ['Switzerland','Swiss ease arms export rules','Fireworks limits pass; VAT rise and',"couples’ tax change fail.",'CONFIRMED','UPI / Wikipedia'],
  ['Oil markets','OPEC+ puts off quotas','2027 decision deferred to June.','Production capacity review continues.','REPORTED','bne IntelliNews'],
  ['Kohlu · Pakistan','11 coal miners killed','Gunmen stopped vehicles.','No group had claimed responsibility.','REPORTED','The Statesman / Anadolu'],
  ['Crete · Greece','2,027+ migrants reach Crete','From eastern Libya in 24 hours.','Year’s high, migration minister says.','REPORTED','Anadolu / Greek minister'],
  ['Cape Canaveral · US','Cygnus XL heads to ISS','Falcon 9 launches ~5 t of cargo.','Space station arrival expected Tuesday.','REPORTED','Space.com'],
  ['United States','Storms delay 5,400+ flights','Thanksgiving return travel hit.','FlightAware, by early Sunday evening.','REPORTED','ArchyNewsy / FlightAware'],
];

const briefs = [
  ['DR Congo','HEALTH','Reuters satellite analysis suggests Ebola deaths are undercounted in two hard-hit areas.',12],
  ['Geneva','CHESS','Javokhir Sindarov beats world champion D. Gukesh in Game 5 to lead 3–2.'],
  ['Bologna','SPORT','Italy beats Spain 2–1 for fourth straight Davis Cup.'],
  ['Lusail','SPORT','Antonelli wins Qatar GP, his 10th win this season.'],
  ['Taiyuan','SPACE','Long March-6C launches four satellites.'],
  ['Ecuador','ELECTION','Polls for mayors and provincial prefects.'],
  ['Karachi','DISASTER','Building collapse death toll rises to 16.'],
  ['Beijing','DIPLOMACY','China calls “reunification” inevitable after Taiwan vote.'],
  ['New Zealand','POLITICS','Luxon calls coalition talks constructive.'],
  ['Bangladesh','UNREST','Clashes near Padma Bridge kill at least 2.'],
  ['Libya','DIPLOMACY','Tripoli summons its ambassador to Ukraine for consultations over the 22 Nov Benghazi port attack.'],
  ['Jordan','ATTACK','Karak church shooting toll rises to 10.'],
  ['Gulf of Oman','CONFLICT','Iran claims US drone hit boat. 1 missing, 2 rescued.'],
  ['Manila','JUSTICE','Drug-war victims’ families seek justice on the eve of Duterte’s ICC trial.'],
];

// Simplified coastlines in longitude and latitude, with the Pacific split at the dateline.
const coasts = [
  [[-168,66],[-158,71],[-140,69],[-125,73],[-108,71],[-95,76],[-79,72],[-65,59],[-60,52],[-73,46],[-81,30],[-81,25],[-90,29],[-98,21],[-87,21],[-82,9],[-78,8],[-83,8],[-95,16],[-105,22],[-116,31],[-125,49],[-134,58],[-151,60],[-161,55],[-168,57],[-156,64]],
  [[-73,77],[-56,83],[-28,82],[-18,72],[-29,61],[-45,59],[-57,66]],
  [[-80,9],[-73,12],[-60,9],[-49,1],[-35,-6],[-39,-17],[-48,-28],[-57,-38],[-66,-55],[-73,-52],[-75,-35],[-71,-18],[-81,-5]],
  [[-10,36],[-10,43],[-3,44],[-6,49],[4,52],[9,55],[7,61],[18,70],[32,70],[42,67],[61,70],[76,73],[108,76],[139,73],[161,68],[179,66],[177,59],[163,57],[155,49],[141,49],[132,42],[126,33],[121,24],[111,20],[105,9],[103,1],[99,7],[96,17],[88,22],[80,8],[77,8],[70,22],[62,24],[58,23],[54,16],[46,13],[41,17],[36,30],[30,32],[34,37],[26,40],[20,39],[15,44],[10,43],[4,44],[0,41],[-5,36]],
  [[-17,15],[-17,22],[-10,31],[-5,36],[9,37],[18,32],[30,31],[34,28],[41,13],[51,11],[46,1],[39,-8],[34,-20],[27,-34],[18,-35],[11,-25],[12,-11],[8,3],[-3,5],[-9,5]],
  [[48,-13],[50,-17],[47,-25],[44,-25],[44,-19]],
  [[112,-22],[115,-34],[126,-35],[132,-32],[143,-38],[151,-35],[154,-27],[146,-17],[142,-11],[138,-17],[130,-12],[123,-16]],
  [[172,-35],[178,-38],[174,-42],[168,-46],[165,-45],[170,-40]],
  [[96,5],[106,-5],[115,-8],[125,-9],[132,-5],[141,-9],[151,-6],[145,-3],[134,-3],[124,-5],[112,-5],[107,-1]],
  [[131,32],[136,36],[140,42],[145,45],[142,39],[139,34]],
  [[-10,50],[-5,50],[1,54],[-3,59],[-7,58]],
];
const project = (lon,lat) => [175+lon*.945, 83-lat*.945];
const pinData = [
  [-3.70,40.42,151,37], [30.52,50.45,222,18], [46.68,24.71,211,79],
  [56.30,26.60,242,71], [35.21,31.77,224,64], [7.45,46.95,172,20],
  [16.36,48.23,194,21], [69.25,29.90,260,53], [25.13,35.24,188,62],
  [-80.60,28.56,112,66], [-98.00,39.00,67,67], [23.65,-2.88,176,103],
];
for (const [i,[,,x,y]] of pinData.entries()) {
  if (pinData.slice(0,i).some(([,,px,py])=>Math.hypot(px-x,py-y)<16)) {
    throw new Error('Overlapping map pin '+(i+1));
  }
}
const map = svg(350,154,rect(0,0,350,154,'#dbe9e5',4) +
  [0,30,60,-30,-60].map(lat=>path(`M5 ${project(0,lat)[1]}H345`,'none','#c5d9d3',1)).join('') +
  coasts.map(poly=>path('M'+poly.map(p=>project(...p).join(' ')).join('L')+'Z','#a6b7a0','#799888',.65)).join('') +
  pinData.map(([lon,lat,x,y])=>{
    const [px,py]=project(lon,lat);
    return path(`M${px} ${py}L${x} ${y}`,'none','#354e52',1)+circle(px,py,2,red);
  }).join('') +
  pinData.map(([, ,x,y],i)=>circle(x,y,7.8,ink)+label(x-(i<9?3:5.8),y+3.5,i+1,10,'#fff')).join(''));

const box = (cls,body,tag='div') => `<${tag} class="${cls}" data-text>${body}</${tag}>`;
function card(story,i) {
  const [place,headline,...rest]=story;
  const [tag,source]=rest.slice(-2);
  return `<article class="card">
    ${box('place', `<b>${i+1}</b> ${esc(place)}`)}
    <div class="art">${art[i]}</div>
    ${box('headline',esc(headline),'h2')}
    <div class="details">${rest.slice(0,-2).map(s=>box('detail',esc(s))).join('')}</div>
    <div class="credit">${box('tag '+tag.toLowerCase(),tag)}${box('source',esc(source))}</div>
  </article>`;
}
const briefColumn = (entries) => `<div class="brief-column">${entries.map(([place,field,body,pin]) =>
  box('brief',`<strong>${pin ? `<span class="brief-pin">${pin}</span> ` : ''}${esc(place)}</strong> <span class="field ${field.toLowerCase()}">${field}</span> ${esc(body)}`)).join('')}</div>`;

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sunday 29 November 2026 | The World in One Day</title>
<style>
*{box-sizing:border-box}
html,body{margin:0;width:1024px;height:1024px;background:#f4efe3;color:#152a38}
body{font-family:"Segoe UI",Arial,sans-serif}
main{width:1024px;height:1024px;padding:16px 25px;display:grid;grid-template-rows:130px 233px 306px 253px 46px;gap:6px}
header{border-top:3px solid #152a38;border-bottom:1px solid #a99f8e}
.kicker{font-size:13px;font-weight:800;letter-spacing:3px;margin-top:6px;line-height:18px}
h1{font-family:Georgia,serif;font-size:66px;letter-spacing:-3px;margin:0;line-height:79px;white-space:nowrap}
.deck{font-size:17px;line-height:23px;font-weight:650;color:#783626}
.leads,.grid{display:grid;gap:8px}
.leads{grid-template-columns:repeat(3,minmax(0,1fr))}
.grid{grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr))}
.card{background:#fffaf0;border:1px solid #b7ad9d;border-top:2px solid #405a5d;padding:4px 7px;display:flex;flex-direction:column;min-width:0}
.place{text-transform:uppercase;font-size:10px;letter-spacing:.65px;font-weight:750;line-height:14px}
.place b{display:inline-block;text-align:center;min-width:16px;background:#152a38;color:white;letter-spacing:0;margin-right:3px}
.art{height:62px;flex:none;margin:2px 0 3px;background:#dbe4df}
.art svg,.map svg{display:block;width:100%;height:100%}
.leads .art{height:114px;margin:3px 0 4px;background:transparent}
.headline{font-family:Georgia,serif;font-size:14px;line-height:18px;margin:0;white-space:nowrap;letter-spacing:-.19px}
.leads .headline{font-size:20px;line-height:25px;letter-spacing:-.5px}
.detail{font-size:11px;line-height:14px;white-space:nowrap}
.leads .detail{font-size:12px;line-height:15px}
.leads .card:nth-child(2) .detail{font-size:10.5px}
.credit{display:flex;gap:6px;align-items:center;margin-top:auto;line-height:14px}
.tag{padding:0 4px;font-size:10px;font-weight:800;color:#173731;background:#d9e8dd;letter-spacing:.2px}
.tag.near-final{color:#583716;background:#f1dfb8}
.tag.reported{color:#143952;background:#dfebee}
.tag.claim{color:#782d1e;background:#f1d9ca}
.source{font-size:10px;color:#43535b;white-space:nowrap}
.bottom{display:grid;grid-template-columns:minmax(0,1fr) 302px;gap:13px;border-top:2px solid #152a38;padding-top:7px;padding-bottom:6px}
.bottom h2{font:700 21px/26px Georgia,serif;margin:0 0 6px}
.briefs{display:grid;grid-template-rows:32px minmax(0,1fr);min-height:0}
.brief-grid{display:grid;grid-template-columns:minmax(0,.96fr) minmax(0,1.04fr);gap:9px}
.brief-column{display:flex;flex-direction:column;min-height:0}
.brief{flex:1 0 auto;font-size:11.5px;line-height:14px;border-top:1px solid #d5cbbb}
.field,.brief-pin{font-size:10px;font-weight:750;padding:0 3px;border-radius:2px;color:#253853;background:#e2e3ea;white-space:nowrap}
.field.health,.field.space{color:#15504b;background:#d5e7df}
.field.sport,.field.chess{color:#594116;background:#efe1ba}
.field.conflict,.field.disaster,.field.unrest,.field.attack{color:#762f27;background:#efdcd1}
.brief-pin{color:#fff;background:#152a38}
.map{border-left:1px solid #b7ad9d;padding-left:10px;display:flex;flex-direction:column}
.map-content{flex:1;display:flex;flex-direction:column;justify-content:center}
.map figure{margin:0;background:#dbe9e5;border-radius:4px}
.map svg{height:171px}
.map-note{font-size:10px;line-height:15px;margin-top:4px;color:#43535b}
footer{border-top:1px solid #a99f8e;padding-top:4px;font-size:10px;line-height:13px;color:#364952}
</style></head><body><main>
<header>
${box('kicker','THE WORLD IN ONE DAY')}
${box('date','Sunday 29 November 2026','h1')}
${box('deck',"Spain's right wins majority · Zelensky open to ceasefire · Saudi coalition strikes Houthis")}
</header>
<section class="leads" aria-label="Lead stories">${stories.slice(0,3).map(card).join('')}</section>
<section class="grid" aria-label="More world news">${stories.slice(3).map((s,i)=>card(s,i+3)).join('')}</section>
<section class="bottom">
<div class="briefs">${box('section-title','Also on Sunday 29 November','h2')}
<div class="brief-grid">
${briefColumn(briefs.slice(0,7))}
${briefColumn(briefs.slice(7))}
</div></div>
<div class="map">${box('section-title','Where it happened','h2')}
<div class="map-content"><figure>${map}</figure>
${box('map-note','7 marks the OPEC Secretariat in Vienna')}</div></div>
</section>
<footer>
${box('footer-line','All items happened or were first reported on 29 Nov 2026. Drawings are illustrations, not photos.')}
${box('footer-line','NEAR-FINAL = near-complete official count as reported  ·  CONFIRMED = official count or event on record')}
${box('footer-line','REPORTED = named outlets  ·  CLAIM = one side’s assertion, not independently verified')}
</footer>
</main><output id="layout-result" hidden></output>
<script>
const tolerance = .35;
const outside = (r,b) => r.left < b.left-tolerance || r.right > b.right+tolerance ||
  r.top < b.top-tolerance || r.bottom > b.bottom+tolerance;
const overlap = (a,b) => Math.min(a.right,b.right)-Math.max(a.left,b.left)>tolerance &&
  Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>tolerance;
function checkLayout(){
  const page=document.querySelector('main').getBoundingClientRect();
  const issues=[];
  const parts=[...document.querySelectorAll('[data-text],svg text')].map(el=>{
    const isSvg=el instanceof SVGElement;
    const name=el.textContent.trim();
    const layoutBounds=[page];
    const clipBounds=[];
    let rects;
    let rawRects;
    if(isSvg){
      rects=rawRects=[el.getBoundingClientRect()];
      clipBounds.push(el.ownerSVGElement.getBoundingClientRect());
    } else {
      const lineHeight=parseFloat(getComputedStyle(el).lineHeight);
      const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
      rawRects=[];
      for(let node=walker.nextNode();node;node=walker.nextNode()){
        if(!node.textContent.trim()) continue;
        const range=document.createRange();
        range.selectNodeContents(node);
        rawRects.push(...range.getClientRects());
      }
      // A DOM Range includes font ascent and descent, which can exceed the
      // CSS line box even when all of the text fits. Keep its horizontal extent.
      rects=rawRects.map(r=>{
        const center=(r.top+r.bottom)/2;
        const half=Math.min(r.height,lineHeight)/2;
        return {left:r.left,right:r.right,top:center-half,bottom:center+half};
      });
      const own=el.getBoundingClientRect();
      layoutBounds.push({left:own.left,right:own.right,top:-Infinity,bottom:Infinity});
    }
    for(let parent=el.parentElement;parent;parent=parent.parentElement){
      if(parent.matches('.card,.brief-column,.briefs,.map,.bottom,header,footer')){
        layoutBounds.push(parent.getBoundingClientRect());
      }
      const style=getComputedStyle(parent);
      const clipX=/^(hidden|clip|auto|scroll)$/.test(style.overflowX);
      const clipY=/^(hidden|clip|auto|scroll)$/.test(style.overflowY);
      if(!clipX&&!clipY) continue;
      // SVG viewport clipping is checked against its full bounding box above.
      if(parent instanceof SVGElement) continue;
      const r=parent.getBoundingClientRect();
      clipBounds.push({left:clipX?r.left+parent.clientLeft:-Infinity,
        right:clipX?r.left+parent.clientLeft+parent.clientWidth:Infinity,
        top:clipY?r.top+parent.clientTop:-Infinity,
        bottom:clipY?r.top+parent.clientTop+parent.clientHeight:Infinity});
    }
    // The fixed-size artboard is the capture target. The renderer separately
    // checks the PNG dimensions, including when dump-dom uses a smaller viewport.
    if(!rects.length || rects.some(r=>layoutBounds.some(b=>outside(r,b))) ||
        rawRects.some(r=>clipBounds.some(b=>outside(r,b)))) issues.push('Overflow or clipping: '+name);
    return {name,rects};
  });
  for(let i=0;i<parts.length;i++) for(let j=i+1;j<parts.length;j++){
    const a=parts[i],b=parts[j];
    if(a.rects.some(r=>b.rects.some(s=>overlap(r,s)))) issues.push('Overlap: '+a.name+' / '+b.name);
  }
  document.querySelector('#layout-result').textContent=encodeURIComponent(JSON.stringify(issues));
}
checkLayout();
</script></body></html>`;

writeFileSync(new URL('page.html',import.meta.url),html);

