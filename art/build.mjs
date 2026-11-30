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
  label(200,92,'176 majority',14) + label(200,112,'350 seats',14) +
  parties.map(([name,count,color],i) =>
    circle(205,11+i*19,4.5,color)+label(216,15+i*19,`${name} ${count}`,14)).join(''));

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
  rect(207,90,94,21,red,3)+label(215,105,'FRONT LINE',14,'#fff'));

const saudi = svg(308,119,rect(0,0,308,119,'#1c3845') +
  circle(245,50,38,'#36525b') +
  path('M0 101L38 89 72 98 110 88 148 100 195 91 238 98 279 88 308 99V119H0Z','#b38358') +
  path('M177 98V84h11V68h10v27h13V63l7-19 8 19v32h12V76h18v21h11V83h19v15Z','#f7d8a6') +
  path('M26 95Q65 17 153 34','none',gold,3) +
  path('M286 14Q227 7 165 32','none','#e6e9dc',2) +
  path('M150 27l14 10-17 4 4-6Z',gold) +
  path('M163 19v8m0 16v8m-16-16h8m16 0h8m-26-11 6 6m9 9 6 6m0-21-6 6m-9 9-6 6','none','#fff3d8',2) +
  rect(231,92,67,20,ink,3)+label(237,107,'RIYADH',14,'#fff'));

// North is up. The narrow strip follows the coast southwest to the Egypt border.
const gaza = svg(308,119,rect(0,0,308,119,'#e7dcc3') +
  path('M0 0H168L151 17 134 32 117 51 103 65 91 77 71 94 42 119H0Z','#39748a') +
  path('M91 77l14 14 13 28H42l29-25Z','#d5bb94') +
  path('M105 91l13 28','none','#8c7658',1.5) +
  path('M145 22l12 7-2 10-9 9-8 4-7 11-10 6-8 14-8 8-14-14 12-12 14-14 17-19Z','#bd5844',ink,1.7) +
  label(12,23,'MEDITERRANEAN',14,'#fff') + label(13,59,'GAZA STRIP',14,'#fff') +
  path('M88 56l23 1','none','#fff1cc',1.4) +
  label(193,42,'ISRAEL',16) + label(57,111,'EGYPT',14) +
  rect(150,78,150,28,ink,4)+circle(164,92,8,teal)+path('M160 92l3 3 5-6','none','#fff',1.5) +
  label(177,97,'PILOT APPROVED',14,'#fff'));

const medium = (bg,body) => svg(230,64,rect(0,0,230,64,bg)+body);
const rial = medium('#d7e3d4',
  rect(20,13,93,39,'#477d60',4)+rect(25,17,83,31,'#dae4c2',3)+
  circle(69,32,12,'#81a178')+label(62,38,'$',17,ink) +
  path('M128 49l21-7 17 1 27-26 16-4m-13-4 13 4-5 12','none','#8b392f',3) +
  path('M126 54h87','none','#6a8570',1));
const ebola = medium('#e4d9c1',
  path('M108 0h122v64H76Z','#b9c3a0') +
  path('M117 0l-16 64m55-64-13 64m52-64-7 64M99 21h131M90 44h140','none','#8e9d85',1) +
  [157,194].map((x,i)=>circle(x,26+i*17,8,'#a74338')+circle(x,26+i*17,3,'#ffcf81')).join('') +
  path('M55 31L178 46 146 8Z','#f8e8a76b') +
  path('M43 14l23 10-8 16-23-10Z','#334f62') +
  path('M30 13l12 4-5 11-12-4Zm35 13 12 4-5 11-12-4Z','#397c99') +
  path('M46 31q-8 9-15 1m15-1-5 9','none',ink,2) +
  rect(7,46,146,16,'#f4ecd8',2)+label(12,58,'OFFICIAL TOLL 6,025',14));
const tirana = medium('#e5cec1',
  path('M128 54V18h80v36m-86-37 46-13 46 13Z','#b18a78') +
  path('M142 22v26m16-26v26m17-26v26m17-26v26','none','#f1dece',5) +
  path('M21 59v-8q0-10 13-10t13 10v8m5 0v-7q0-10 14-10t14 10v7m5 0v-9q0-10 14-10t14 10v9',ink) +
  [34,66,99].map((x,i)=>circle(x,34-i%2,6,ink)).join('') +
  rect(47,6,48,18,red,2)+path('M71 24v17m-17-28h33m-30 5h27','none','#f5d9c5',2));
const tennis = medium('#cfdcc9',
  path('M25 11h180l17 44H8Z','#619176')+path('M33 16h163l12 33H20ZM115 17v32M27 32h175','none','#eff3da',1.3) +
  path('M97 13h36v13q0 15-18 15T97 26Zm7 4H90v6q0 9 12 9m24 0q14 0 14-9v-6h-12','none',gold,4) +
  path('M115 42v6m-12 3h24','none',gold,4)+circle(180,34,8,'#f4e87e') +
  path('M175 29q7 2 9 10','none','#fff9c9',1.4));
const [hormuz,unity,swiss,oil,miners,crete,cygnus,flights] = [
  medium('#275461', waves(0,51,9)+waves(13,59,8) +
    path('M23 35h121l-15 14H39Z',gold)+rect(35,25,27,11,cream)+rect(40,18,13,7,cream) +
    path('M67 33h55m-48 0v-5h43v5','none',cream,1.5) +
    path('M179 37v-8m6 10 5-6m-3 12h8m-10 6 5 6m-11-4v8m-6-10-5 6m3-12h-8m10-6-5-6','none',gold,2.4) +
    circle(179,45,9,ink)+circle(177,42,2.5,'#77a3a6') +
    rect(126,6,99,20,cream,3)+label(132,21,'UNVERIFIED',14)),
  medium('#e8e0cc',
    rect(26,18,20,35,teal,4)+rect(184,18,20,35,red,4) +
    path('M36 55V44q0-10 10-10h13q10 0 12 12l11 9ZM194 55V44q0-10-10-10h-13q-10 0-12 12l-11 9Z',ink) +
    circle(55,25,8,ink)+circle(175,25,8,ink) +
    rect(69,47,92,8,'#a56f50',3)+rect(81,54,5,7,'#744d3b')+rect(144,54,5,7,'#744d3b') +
    path('M109 32h-7a4 4 0 0 0 0 8h5m14-8h7a4 4 0 0 1 0 8h-5m-12 2 3-4m3-5 3-4','none',red,2) +
    rect(77,4,76,20,ink,3)+label(84,19,'NO DEAL',14,'#fff')),
  medium('#eadbc9',rect(19,15,35,35,red,5)+rect(33,22,7,21,'#fff')+rect(26,29,21,7,'#fff') +
    rect(70,26,69,32,ink,3)+rect(81,31,47,3,'#afc3c4') +
    path('M91 7l21 1 9 21H89Z',cream) +
    [0,1,2,3].map(i=>{
      const x=154+(i%2)*32,y=10+Math.floor(i/2)*24;
      return rect(x,y,23,19,i<2?'#d7e6d9':'#f0d2c6',3) +
        (i<2?path('M'+(x+6)+' '+(y+9)+'l4 4 6-7','none','#276056',2):
          path('M'+(x+8)+' '+(y+6)+'l7 7m0-7-7 7','none',red,2));
    }).join('')),
  medium('#cddbd2',rect(49,13,47,41,ink,5)+path('M49 23h47m-47 21h47','none','#9fb3a7',2)+path('M72 24c-7 9-9 12-9 16a9 9 0 0 0 18 0c0-4-2-7-9-16Z',gold)+rect(126,12,56,43,cream,5)+rect(126,12,56,13,teal,4)+label(135,44,'JUNE',14)),
  medium('#37434a',path('M0 55l36-30 24 14 26-29 34 28 20-15 47 31 43-22v32H0Z','#657272')+
    path('M84 51q5-22 25-22t25 22Z',gold)+rect(78,48,62,6,cream,3)+rect(105,32,9,13,'#e59a49',2)+path('M151 53l12-13 15 4 6 12h-32Z',ink)),
  medium('#306b78',waves(3,52,8)+waves(18,60,8)+path('M128 8l25-3 15 3 17-1 16 3 4 6-8 7-15 2-16-3-14 2-21-4Z','#efd6a5')+label(143,20,'CRETE',14)+
    path('M41 40q39 8 87-5l-15 14H57Z',gold)+[60,74,88,102].map(x=>circle(x,36,3.7,cream)).join('')+
    path('M92 22q15-10 29-8m-5-5 6 5-4 5','none','#f8e8be',1.5)),
  medium('#233e55',circle(175,16,9,'#e8cf9d')+path('M0 62q96-22 230-5v7H0Z','#437c8c')+
    path('M106 41L97 61l12-5 9-15Z',gold)+path('M105 40l14-25 13-7-1 15-15 25Z',cream)+path('M107 32l-9 4-3 10 12-5m10 1 2 11 9-8 1-11',blue)+circle(121,24,3,blue)+circle(57,15,1.6,cream)+circle(151,34,1.5,cream)),
  medium('#cedbe0',path('M20 32a11 11 0 0 1 9-11 14 14 0 0 1 26-4 10 10 0 0 1 13 10h8a6 6 0 0 1 0 12H26a7 7 0 0 1-6-7Z','#5e788a')+
    path('M43 41l-7 10m22-10-7 10m22-10-7 10','none',blue,2)+
    path('M99 31l26 1-12-17 8-1 23 18 42-2q12 1 9 7l-50 3-20 13-8-1 10-12-23-2-10-12Z',ink)),
];

const regions = ['Europe','Middle East','Asia','Africa','Americas','Oceania','Space'];
const stories = [
  ['Europe','Madrid · Spain',["Spain’s right wins",'majority'],['PP 132 + Vox 52 = 184 of 350 seats.','Sánchez concedes. Turnout ~79%.','No coalition yet.'],'NEAR-FINAL','France 24 / Interior Ministry',hemicycle],
  ['Middle East','Israel · Gaza',['Israel approves','Gaza force pilot'],['International Stabilization Force.','Cabinet: sole mission is disarming Hamas.','No entry date or troop count announced.'],'REPORTED','Axios / France 24',gaza],
  ['Europe','Ukraine',['Zelensky open to','ceasefire'],['Halt at current line; annexations not recognised.','Russian strikes kill 3+, Ukrainian officials say.','Moscow claims it downed 1,017 Ukrainian drones.'],'REPORTED','Al Jazeera via NewsLantern',ukraine],
  ['Middle East','Saudi Arabia · Yemen',['Saudi coalition','hits Houthis'],['It says it intercepted a Riyadh-bound missile.','Houthis threaten Jeddah and Red Sea ports.','Pakistan says it will send troops.'],'REPORTED','CNBC',saudi],
  ['Middle East','Strait of Hormuz',['Iran claims tanker mine hits'],['Guard navy says two tankers hit.'],'CLAIM','Middle East Eye',hormuz],
  ['Middle East','Israel',['Unity talks end without deal'],['Neither bloc has 61 of 120 seats.'],'REPORTED','Gulf News',unity],
  ['Europe','Switzerland',['Swiss ease arms export rules'],['Fireworks limits pass. Both tax votes fail.'],'CONFIRMED','UPI / Wikipedia',swiss],
  ['Middle East','Iran',['Rial passes 3m per US dollar'],['Tehran open market: ~1.15m a year ago.'],'REPORTED','Al Jazeera',rial],
  ['Europe','Oil markets',['OPEC+ puts off 2027 quotas'],['Decision deferred to June 2027.'],'REPORTED','bne IntelliNews',oil],
  ['Asia','Kohlu · Pakistan',['11 coal miners killed'],['Gunmen stopped vehicles. No group claimed it.'],'REPORTED','The Statesman / Anadolu',miners],
  ['Europe','Crete · Greece',['2,027+ migrants reach Crete'],['From eastern Libya in 24 hours.'],'REPORTED','Anadolu / Greek minister',crete],
  ['Africa','DR Congo',['Ebola toll: possible undercount'],['Satellite analysis points to two hard-hit areas.'],'REPORTED','Reuters / Daily Maverick',ebola],
  ['Europe','Tirana · Albania',['Protest clashes resume'],['Day two. Protesters demand PM resign.'],'REPORTED','Euronews',tirana],
  ['Space','Cape Canaveral · US',['Cygnus XL heads to ISS'],['Falcon 9 lofts ~5 t. Arrival expected Tuesday.'],'REPORTED','Space.com',cygnus],
  ['Americas','United States',['Storms delay 5,400+ flights'],['Thanksgiving return travel, by early evening.'],'REPORTED','ArchyNewsy / FlightAware',flights],
  ['Europe','Bologna · Italy',['Italy wins Davis Cup'],['Beat Spain 2–1 for fourth straight title.'],'REPORTED','The Tico Times',tennis],
];

const briefs = [
  ['Europe','Geneva','sport','Chess: Sindarov beats D. Gukesh in Game 5, leads 3–2.'],
  ['Middle East','Lusail','sport','F1: Antonelli wins Qatar GP, his 10th win this season.'],
  ['Space','Taiyuan','space','Long March-6C launches four satellites.'],
  ['Americas','Ecuador','government','Votes for mayors and provincial prefects.'],
  ['Asia','Karachi','society','Building collapse toll rises to 16.'],
  ['Asia','Beijing','government','China calls “reunification” inevitable after Taiwan vote.'],
  ['Oceania','New Zealand','government','Luxon calls coalition talks constructive.'],
  ['Asia','Bangladesh','security','Padma Bridge clashes kill at least 2.'],
  ['Africa','Libya','government','Summons its ambassador to Ukraine for consultations over the 22 Nov Benghazi port attack.'],
  ['Middle East','Jordan','security','Karak church shooting toll rises to 10.'],
  ['Middle East','Gulf of Oman','security','Iran claims US drone hit boat. 1 missing, 2 rescued.'],
  ['Asia','Manila','society','Drug-war victims’ families seek justice before Duterte’s ICC trial.'],
  ['Asia','Kazakhstan','government','Votes for 3,447 seats across 228 local councils.'],
  ['Europe','Gagauzia','government','Independent Alexandr Stoianoglo elected governor.'],
  ['Asia','Bangladesh / Pakistan','economy','Sign five-year essentials pact covering rice, wheat and sugar.'],
  ['Asia','Jharkhand','society','13 devotees killed in highway crash.'],
  ['Americas','El Salvador / Haiti','security','Bukele tells gangs to surrender and return four kidnapped technicians.'],
  ['Americas','Washington','economy','Lawmakers to question Nvidia chief over alleged chip smuggling to China.'],
  ['Europe','Valencia','sport','MotoGP: Raul Fernandez wins. Marc Marquez 2nd in final race.'],
  ['Asia','Tokyo','sport','Horse racing: Ombudsman wins Japan Cup with William Buick.'],
  ['Europe','England','sport','Football: Arsenal 2–2 Man City. Everton 1–1 Liverpool.'],
  ['Middle East','Doha','sport','Cricket: Sri Lanka A beats Pakistan A by one wicket in final.'],
  ['Europe','Turkiye','sport','Basketball: 101–83 win over Iceland in FIBA World Cup qualifier.'],
];

const leadCount = 4;
const counts = Object.fromEntries(regions.map(region=>[region,0]));
for (const [region] of [...stories,...briefs]) {
  if (!Object.hasOwn(counts, region)) throw new Error('Unknown story region: '+region);
  counts[region]++;
}
if (leadCount !== 4 || stories.length-leadCount !== 12 || briefs.length !== 23 ||
    Object.values(counts).reduce((total,count)=>total+count,0) !== 39) {
  throw new Error('Expected 4 leads, 12 illustrated cards and 23 briefs.');
}

const box = (cls,body,tag='div') => `<${tag} class="${cls}" data-text>${body}</${tag}>`;
function card([,place,headline,details,tag,source,drawing],i) {
  return `<article class="card" data-story="${i+1}">
    ${box('place', `<b>${i+1}</b> ${esc(place)}`)}
    <div class="art">${drawing}</div>
    ${box('headline',headline.map(esc).join('<br>'),'h2')}
    <div class="details">${details.map(s=>box('detail',esc(s))).join('')}</div>
    <div class="credit">${box('tag '+tag.toLowerCase(),tag)}${box('source',esc(source))}</div>
  </article>`;
}
function briefColumn(start,end) {
  return `<div class="brief-column">${briefs.slice(start,end).map(([,place,field,body],i)=>{
    const number=stories.length+start+i+1;
    return `<div class="brief ${field}" data-story="${number}">
      ${box('brief-number',number)}${box('brief-copy',`<strong>${esc(place)}</strong> ${esc(body)}`)}
    </div>`;
  }).join('')}</div>`;
}


const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sunday 29 November 2026 | The World in One Day</title>
<style>
*{box-sizing:border-box}
html,body{margin:0;width:1024px;height:1024px;background:#f4efe3;color:#152a38}
body{font-family:"Segoe UI",Arial,sans-serif}
main{width:1024px;height:1024px;padding:16px 23px;display:grid;grid-template-rows:122px 27px 221px 327px 234px 31px;gap:6px}
header{border-top:3px solid #152a38}
.masthead{display:flex;justify-content:space-between;align-items:center;margin-top:4px;line-height:15px}
.kicker{font-size:11px;font-weight:800;letter-spacing:2.5px}
.edition{font-size:10px;font-weight:750;letter-spacing:.8px;color:#43535b}
h1{font:700 66px/72px Georgia,serif;letter-spacing:-3px;margin:7px 0 0;white-space:nowrap}
.deck{font-size:16px;line-height:20px;font-weight:700;color:#783626;white-space:nowrap}
.regions{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));align-items:center;background:#203946;color:#fffbef;border-radius:2px}
.region{display:flex;align-items:baseline;justify-content:center;gap:6px;font-size:10px;line-height:19px;letter-spacing:.4px;text-transform:uppercase;border-left:1px solid #55707a;white-space:nowrap}
.region:first-child{border-left:0}
.region b{font-size:14px;color:#ffd894}
.leads,.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
.grid{grid-template-rows:repeat(3,minmax(0,1fr))}
.card{background:#fffaf0;border:1px solid #c3b9a8;border-top:2px solid #587176;padding:2px 6px;display:flex;flex-direction:column;min-width:0}
.leads .card{border-top:3px solid #96643b;padding:4px 7px}
.place{text-transform:uppercase;font-size:9.5px;letter-spacing:.5px;font-weight:750;line-height:11px;white-space:nowrap}
.leads .place{line-height:14px}
.place b{display:inline-block;text-align:center;min-width:18px;background:#152a38;color:white;letter-spacing:0;margin-right:3px}
.art{height:43px;flex:none;margin:2px 0;background:#e9e0ce}
.art svg{display:block;width:100%;height:100%}
.leads .art{height:87px;margin:3px 0 4px}
.headline{font:700 14px/16px Georgia,serif;margin:0;white-space:nowrap;letter-spacing:-.2px}
.leads .headline{font-size:20px;line-height:22px;letter-spacing:-.35px}
.detail{font-size:10px;line-height:12px;white-space:nowrap}
.leads .detail{font-size:10px;line-height:14px}
.leads .card:nth-child(3) .detail{font-size:9.75px;letter-spacing:-.12px}
.credit{display:flex;gap:6px;align-items:center;margin-top:auto;line-height:11px;white-space:nowrap}
.leads .credit{line-height:13px}
.tag{padding:0 4px;font-size:9px;font-weight:800;color:#173731;background:#d9e8dd;letter-spacing:.15px}
.tag.near-final{color:#583716;background:#f1dfb8}
.tag.reported{color:#143952;background:#dfebee}
.tag.claim{color:#782d1e;background:#f1d9ca}
.source{font-size:9.5px;color:#43535b;white-space:nowrap}
.bottom{display:grid;grid-template-rows:26px minmax(0,1fr);row-gap:4px;border-top:2px solid #152a38;padding:4px 0 3px}
.bottom h2{font:700 22px/26px Georgia,serif;margin:0}
.brief-grid{display:grid;grid-template-columns:minmax(0,1.03fr) minmax(0,.96fr) minmax(0,1.01fr);gap:12px}
.brief-column{display:flex;flex-direction:column;min-height:0}
.brief{flex:1 0 auto;display:grid;grid-template-columns:21px minmax(0,1fr);gap:5px;align-items:start;align-content:center;border-top:1px solid #d5cbbb}
.brief-copy{font-size:12px;line-height:13px}
.brief-copy strong{margin-right:2px}
.brief-number{background:#566d80;color:#fff;text-align:center;font-size:9.5px;font-weight:800;line-height:13px;border-radius:2px}
.government{--field:#566d80}.security{--field:#923f38}.society{--field:#79614b}
.economy{--field:#396355}.sport{--field:#735a83}.space{--field:#315c7d}
.brief .brief-number{background:var(--field)}
footer{border-top:1px solid #a99f8e;padding-top:2px;font-size:10px;line-height:13px;color:#364952}
</style></head><body><main>
<header>
<div class="masthead">${box('kicker','THE WORLD IN ONE DAY')}${box('edition','39 STORIES · ALL DATED OR FIRST REPORTED 29 NOVEMBER 2026')}</div>
${box('date','Sunday 29 November 2026','h1')}
${box('deck',"Spain's right wins majority · Israel approves Gaza force pilot · Zelensky open to ceasefire")}
</header>
<section class="regions" aria-label="Story counts by region">
${regions.map(region=>box('region',`${region} <b>${counts[region]}</b>`)).join('')}
</section>
<section class="leads" aria-label="Lead stories">${stories.slice(0,leadCount).map(card).join('')}</section>
<section class="grid" aria-label="More world news">${stories.slice(leadCount).map((story,i)=>card(story,i+leadCount)).join('')}</section>
<section class="bottom">
${box('section-title','Also on Sunday 29 November','h2')}
<div class="brief-grid">${briefColumn(0,9)}${briefColumn(9,16)}${briefColumn(16,23)}</div>
</section>
<footer>
${box('footer-line','NEAR-FINAL = near-complete official count as reported  ·  CONFIRMED = official count or event on record')}
${box('footer-line','REPORTED = named outlets  ·  CLAIM = one side’s assertion, not independently verified  ·  Drawings are illustrations, not photos.')}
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
    const textSizes=[...el.childNodes].some(n=>n.nodeType===Node.TEXT_NODE && n.textContent.trim())
      ? [el,...el.querySelectorAll('b,strong')]
      : [...el.querySelectorAll('b,strong')];
    for(const text of textSizes){
      const matrix=isSvg ? text.getScreenCTM() : null;
      const scale=matrix ? Math.min(Math.hypot(matrix.a,matrix.b),Math.hypot(matrix.c,matrix.d)) : 1;
      if(parseFloat(getComputedStyle(text).fontSize)*scale<8.99) issues.push('Text smaller than 9 px: '+name);
    }
    for(let parent=el.parentElement;parent;parent=parent.parentElement){
      if(parent.matches('.art,.card,.brief,.brief-column,.brief-grid,.bottom,.regions,header,footer')){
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

