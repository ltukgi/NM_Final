{
const PAL={indigo:'#8DA4BE',blush:'#E5B5AC',moss:'#B7C69A',ochre:'#D9B47E',wisteria:'#BDB0D4',gardenia:'#EBD592'};
const MOODS=Object.keys(PAL);
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const START_DATE=new Date(2026,11,12);
const dayNum=d=>Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
const START=dayNum(START_DATE);
const fromNum=n=>{const d=new Date(n*864e5);return new Date(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate());};
const short=n=>{const d=fromNum(n);return MON[d.getMonth()]+' '+d.getDate();};
const rnd=(a,b)=>{const x=Math.sin(a*12.9898+b*78.233)*43758.5453;return x-Math.floor(x);};
const words=t=>{const s=t.trim();return s?s.split(/\s+/).length:0;};
const clock=(h,m)=>((h%12)||12)+':'+String(m).padStart(2,'0')+(h<12?' AM':' PM');
const $=id=>document.getElementById(id);
const EZ=['cubic-bezier(.6,.05,.3,1)','cubic-bezier(.4,0,.2,1)','cubic-bezier(.75,.1,.25,.95)','cubic-bezier(.3,.6,.4,1)','cubic-bezier(.85,0,.15,1)'];
function pen(n,seed,acc){const a=rnd(n,seed+11),b=rnd(n,seed+12),c=rnd(n,seed+13);
  const dur=(.18+a*a*.75)/3,gap=(15+b*85+(c>.88?160:0))/3;acc.t+=gap;
  return `--dur:${dur.toFixed(2)}s;--del:${Math.round(acc.t)}ms;--ez:${EZ[Math.floor(c*EZ.length)]};--an:${b>.78?'stut':'cut'}`;}

const P=[
{id:'me',name:'Me',wood:'#5C4433',seed:1,dens:.78,shareP:.6,fav:['blush','moss'],x:170,d:0,pool:['Long call with my brother.','A Sunday of doing nothing.','Interview done. Sleeping on it.','First snow. Forgot my gloves.','Made soup. Too much soup.','Read on the bus and missed my stop.']},
{id:'jiwoo',name:'Jiwoo',wood:'#7C5B3D',seed:2,dens:.72,shareP:.7,fav:['blush','indigo'],x:330,d:1,pool:['Window seat on a rainy bus.','Played piano after years. My fingers remembered.','Got a haircut. Nobody noticed.','Burnt the toast, ate it anyway.','Found a coin in last winter’s coat.','Sunset from the office stairwell.']},
{id:'haram',name:'Haram',wood:'#8A6A52',seed:4,dens:.9,shareP:.65,fav:['gardenia','ochre'],x:475,d:2,pool:['A fish-bread truck parked outside the office.','Good mood for no reason.','Deadline done!','Coffee number three. Regrets.','Someone held the elevator for me.','Rain on the window, lo-fi on.']},
{id:'doyun',name:'Doyun',wood:'#4A4642',seed:5,dens:.55,shareP:.5,fav:['wisteria','indigo'],x:615,d:1,pool:['The cat fell asleep on my keyboard.','Missed the first snow photo.','Nailed the ramen water ratio.','Walked home the long way.','Fixed the squeaky door. Felt powerful.','Bought socks. That’s it.']},
{id:'minseo',name:'Minseo',wood:'#9C8466',seed:3,dens:.45,shareP:.6,fav:['moss','indigo'],x:760,d:2,pool:['Bought a new notebook.','Walked for forty minutes.','Tea, a blanket, a book.','Quiet day.','Said no to something. Felt good.']}
];
const FIX={};
FIX['jiwoo|'+START]={text:'Tried the new convenience-store ice cream. Failed. Still laughed.',mood:'blush',shared:true,time:'2:14 PM'};
FIX['haram|'+START]={text:'Sleepy.',mood:'gardenia',shared:true,time:'11:02 AM'};
FIX['doyun|'+START]={text:'Long day.',mood:'indigo',shared:false,time:'6:40 PM'};
FIX['minseo|'+START]=null;

const KEY='notch-demo-v2';
const fresh0=()=>({offset:0,mine:{},react:{},sel:null,view:'grove',draft:'Walked alone at lunch. Cold wind, light heart.',mood:'blush',share:true});
let S=fresh0();
try{const raw=localStorage.getItem(KEY)||localStorage.getItem('notch-demo-v1');if(raw){const o=JSON.parse(raw);['offset','mine','react','draft','mood','share'].forEach(k=>{if(o[k]!=null)S[k]=o[k];});}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}};
const today=()=>START+S.offset;
let freshDay=null;

function gen(p,n){
  const k=p.id+'|'+n;
  if(k in FIX){const f=FIX[k];return f?{...f,words:words(f.text)}:null;}
  const r=rnd(n,p.seed);if(r>p.dens)return null;
  const text=p.pool[(n*7+p.seed)%p.pool.length];
  const w=words(text);
  const mood=rnd(n,p.seed+3)<.6?p.fav[Math.floor(rnd(n,p.seed+4)*2)]:MOODS[Math.floor(rnd(n,p.seed+5)*6)];
  return {text,words:w,mood,shared:rnd(n+.5,p.seed+9)<p.shareP,time:clock(8+Math.floor(rnd(n,p.seed+7)*14),Math.floor(rnd(n,p.seed+8)*60))};
}
function entry(p,n){
  if(p.id==='me'){if(n<START)return gen(p,n);return S.mine[n]||null;}
  return gen(p,n);
}
function dayEntry(p,n){
  let e=entry(p,n);
  if(p.id==='me'&&n===today()&&!e&&words(S.draft)>0)e={text:S.draft,words:words(S.draft),mood:S.mood,shared:S.share,draft:true};
  return e;
}
function ringsFor(p,weeks){
  const out=[];const t=today();
  for(let k=0;k<weeks;k++){let col=null,wrote=false;for(let j=0;j<7;j++){const e=entry(p,t-k*7-j);if(e){wrote=true;if(e.shared&&!col)col=e.mood;}}out.push({col,wrote});}
  return out;
}

/* ---------- overview ---------- */
const SC=[1,.86,.74],DAYS=28,W=900,H=724;
function geo(p){const s=SC[p.d],base=650-p.d*34,L=540*s;return {s,base,L,top:base-L,w:34*s,x:p.x};}
const postPath=(x,top,base,w,s)=>`M ${x-w/2} ${top+8*s} Q ${x} ${top-6*s} ${x+w/2} ${top+6*s} L ${x+w*.44} ${base} L ${x-w*.47} ${base} Z`;
function postSVG(p){
  const {s,base,L,top,w,x}=geo(p),isMe=p.id==='me',t=today();
  let rings='',lines='',k2=0;const acc={t:0};
  ringsFor(p,6).forEach((r,k)=>{const rr=(8+k*7)*s;rings=`<ellipse cx="${x}" cy="${base}" rx="${rr}" ry="${(rr*.3).toFixed(1)}" fill="none" stroke="${r.col?PAL[r.col]:'#C9C4BA'}" stroke-width="${(3*s).toFixed(1)}" opacity="${r.col?.85:r.wrote?.55:.3}"/>`+rings;});
  for(let i=0;i<DAYS;i++){
    const n=t-(DAYS-1)+i,e=dayEntry(p,n);if(!e)continue;
    const r=rnd(n,p.seed+1),y=base-28*s-i*((L-48*s)/(DAYS-1)),th=Math.min(1+Math.log2(1+e.words)*.62,4.6)*s;
    lines+=`<line pathLength="1" style="${pen(n,p.seed,acc)}" x1="${(x-w/2-6*s).toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x+w/2+(4+r*6)*s).toFixed(1)}" y2="${(y-(r-.5)*2).toFixed(1)}" stroke="#1F1E1C" stroke-linecap="round" stroke-width="${th.toFixed(2)}" opacity="${e.draft?.45:.82}"/>`;
  }
  const path=postPath(x,top,base,w,s);
  const label=isMe?`<g transform="rotate(-4 ${x} ${base+40})"><rect x="${x-15}" y="${base+25}" width="30" height="30" rx="2" fill="#A8443A"/><text x="${x}" y="${base+46}" text-anchor="middle" font-family="Instrument Serif, serif" font-size="16" fill="#FAF9F6">Me</text></g>`
    :`<text class="label" x="${x}" y="${base+30+(1-s)*10}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" letter-spacing="1.6" fill="#6B675F">${p.name.toUpperCase()}</text>`;
  return `<g class="post" id="post-${p.id}" opacity="${[1,.92,.8][p.d]}">
<g filter="url(#wash)">${rings}</g>
<g class="body"><path d="${path}" fill="${p.wood}" opacity=".18" filter="url(#bleed)"/><path d="${path}" fill="${p.wood}" filter="url(#brush)"/></g>
<g class="notches" filter="url(#ink)">${lines}</g>
${label}</g>`;
}
function skyMoods(){const t=today();return P.map(p=>entry(p,t)).filter(e=>e&&e.shared).map(e=>e.mood);}
function renderOverview(){
  const moods=skyMoods();
  const spots=[[540,190,300,110,.42],[720,160,190,80,.45],[400,250,200,75,.24],[790,300,130,60,.18]];
  const sky=spots.map((sp,i)=>{const m=moods[i%Math.max(moods.length,1)];return `<ellipse cx="${sp[0]}" cy="${sp[1]}" rx="${sp[2]}" ry="${sp[3]}" fill="${m?PAL[m]:'#D8D3CA'}" opacity="${m?sp[4]:.25}"/>`;}).join('');
  const order=[...P].sort((a,b)=>b.d-a.d);
  const hits=P.map(p=>{const {s,top,L,x}=geo(p);const label=p.id==='me'?'Your post. Open today’s page.':p.name+'’s post. Step closer.';
    return `<button class="hit" data-id="${p.id}" aria-label="${esc(label)}" style="left:${((x-48*s)/W*100).toFixed(2)}%;top:${((top-12)/H*100).toFixed(2)}%;width:${(96*s/W*100).toFixed(2)}%;height:${((L+70)/H*100).toFixed(2)}%"></button>`;}).join('');
  $('grove').innerHTML=`<svg viewBox="0 0 ${W} ${H}" style="overflow:visible" role="img" aria-label="Five painted posts under a sky washed with today’s shared colours">
<g class="sky" filter="url(#sky)" style="mix-blend-mode:multiply">${sky}</g>
<path d="M 10 664 C 250 652, 560 660, 890 648" fill="none" stroke="#1F1E1C" stroke-width="1" opacity=".25" filter="url(#ink)"/>
${order.map(postSVG).join('')}</svg>${hits}`;
  const n=moods.length;
  $('skyLine').textContent=n?`Blended from ${n===1?'one mood':n+' moods'} shared so far.`:'No colours shared yet today.';
  $('chips').innerHTML=[...new Set(moods)].map(m=>`<span><i style="background:${PAL[m]}"></i>${cap(m)}</span>`).join('')||'<span>Waiting for the first colour</span>';
  const d=fromNum(today());
  $('dateLine').textContent=`${WD[d.getDay()]} · ${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()}`;
  const t=today();
  $('sofar').innerHTML=P.map(p=>{const e=entry(p,t);const st=e?(e.shared?'Shared a line':'Cut a notch, kept the words'):'Quiet so far';return `<li><span>${p.id==='me'?'You':esc(p.name)}</span><span>${st}</span></li>`;}).join('');
}

/* ---------- focus ---------- */
const FW=160;
const V={end:null,pin:null};let G=null;
function focusSVG(p,FH,end){
  const isMe=p.id==='me',x=FW/2,w=46,top=34,base=FH-56,step=(base-top-44)/(DAYS-1);
  let rings='',washes='',lines='',ticks='',k=0,hasB=false;const acc={t:0};
  ringsFor(p,8).forEach((r,j)=>{const rr=10+j*7.5;rings=`<ellipse cx="${x}" cy="${base}" rx="${rr}" ry="${(rr*.3).toFixed(1)}" fill="none" stroke="${r.col?PAL[r.col]:'#C9C4BA'}" stroke-width="3.4" opacity="${r.col?.85:r.wrote?.55:.3}"/>`+rings;});
  const ys={};
  for(let i=0;i<DAYS;i++){
    const n=end-(DAYS-1)+i,y=base-26-i*step;ys[n]=y;
    const dd=fromNum(n);
    if(dd.getDate()===1){const yl=y+step/2,pm=MON[(dd.getMonth()+11)%12].toUpperCase();ticks+=`<line x1="4" y1="${yl.toFixed(1)}" x2="34" y2="${yl.toFixed(1)}" stroke="#6B675F" stroke-width="1"/><text x="4" y="${(yl-5).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="1" fill="#6B675F">${MON[dd.getMonth()].toUpperCase()}</text>${i>0?`<text x="4" y="${(yl+14).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="1" fill="#6B675F">${pm}</text>`:''}`;hasB=true;}
    if(i===DAYS-1&&!hasB)ticks+=`<text x="4" y="${(y+4).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="1" fill="#6B675F">${MON[dd.getMonth()].toUpperCase()}</text>`;
    const e=dayEntry(p,n);if(!e)continue;
    const r=rnd(n,p.seed+1),th=Math.min(1.4+Math.log2(1+e.words)*.9,6.5),lw=Math.min(Math.log2(1+e.words)/Math.log2(61),1),rx=10+lw*44;
    if(isMe||e.shared)washes+=`<ellipse class="fw" data-n="${n}" style="--i:${k}" cx="${(x+w/2+rx*.7).toFixed(1)}" cy="${y.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${(5+th*1.1).toFixed(1)}" fill="${PAL[e.mood]}" opacity="${(isMe&&!e.shared?.3:.55+lw*.35).toFixed(2)}"/>`;
    const cls=n===freshDay?'fresh':'fn';
    lines+=`<line class="${cls}" data-n="${n}" pathLength="1" style="--i:${k++};${pen(n,p.seed,acc)}" x1="${(x-w/2-7).toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x+w/2+5+r*7).toFixed(1)}" y2="${(y-(r-.5)*2.5).toFixed(1)}" stroke="#1F1E1C" stroke-linecap="round" stroke-width="${th.toFixed(2)}" opacity="${e.draft?.4:.88}"${e.draft?' stroke-dasharray="3 4"':''}/>`;
  }
  const path=postPath(x,top,base,w,1);
  const svg=`<svg viewBox="0 0 ${FW} ${FH}" role="img" aria-label="${esc(isMe?'Your post':p.name+'’s post')}, ${esc(short(end-(DAYS-1)))} to ${esc(short(end))}">
<g filter="url(#wash)">${rings}</g>
<path d="${path}" fill="${p.wood}" opacity=".2" filter="url(#bleed)"/><path d="${path}" fill="${p.wood}" filter="url(#brush)"/>
<g filter="url(#wash)" style="mix-blend-mode:multiply">${washes}</g>
<g filter="url(#ink)">${lines}</g>
${ticks}
<line id="scrubLine" x1="22" x2="150" y1="0" y2="0" stroke="#A8443A" stroke-width="1.2" opacity="0"/></svg>`;
  return {svg,ys,base,step};
}
function timeline(p,ys,FH,scale,end){
  const isMe=p.id==='me',items=[],t=today();
  for(let n=end;n>end-DAYS;n--){const e=dayEntry(p,n);if(!e||e.draft)continue;if(!isMe&&!e.shared)continue;items.push([n,e]);if(items.length>=(scale<1?6:9))break;}
  const gap=scale<1?68:56;let prev=-1e9;
  const rows=items.map(([n,e],i)=>{const ny=ys[n]*scale;let y=Math.max(ny-12,prev+gap);prev=y;return {n,e,ny,y,i};});
  const h=Math.max(FH*scale,prev+70);
  const leaders=rows.map(r=>`<path d="M 0 ${r.ny.toFixed(1)} C 18 ${r.ny.toFixed(1)}, 18 ${(r.y+12).toFixed(1)}, 38 ${(r.y+12).toFixed(1)}" fill="none" stroke="#1F1E1C" stroke-width="1" stroke-dasharray="2 3" opacity=".35"/>`).join('');
  const html=rows.map(r=>`<button class="row${r.n===t?' today':''}" data-day="${r.n}" style="top:${r.y.toFixed(1)}px;--i:${r.i}"><span class="d"><span class="sw" style="background:${PAL[r.e.mood]}"></span>${r.n===t?'Today':esc(short(r.n))}</span><span class="t${r.e.shared?'':' priv'}">${esc(r.e.text)}</span></button>`).join('')
    ||`<div class="row" style="top:${(FH*scale/2).toFixed(0)}px"><span class="d"></span><span class="t priv">${isMe?'No notches in these weeks.':'Nothing shared in these weeks.'}</span></div>`;
  return `<svg aria-hidden="true">${leaders}</svg>${html}<div class="slip" id="slip" hidden></div><div style="height:${h.toFixed(0)}px"></div>`;
}
function reactRow(pid,n){
  return `<div class="reacts">${[['hug','Hug','indigo'],['same','Me too','blush'],['lovely','Lovely','moss']].map(k=>{const on=S.react[pid+'|'+n]===k[0];return `<button data-react="${pid}|${n}|${k[0]}" aria-pressed="${on}"><i style="background:${PAL[k[2]]}"></i>${k[1]}</button>`;}).join('')}</div>`;
}
function sidePanel(p){
  const t=today();
  if(p.id==='me'){
    const done=S.mine[t],wc=words(S.draft);
    return `<p class="mono">${esc(short(t))} · your post</p>
<h2>Today, <em>how are you?</em></h2>
<p class="status">${done?'Today’s notch is cut. You can redraw it until midnight.':'One word is enough. The notch grows as you write.'}</p>
<label for="entry" class="lbl">Today’s line</label>
<textarea id="entry" placeholder="Right now I feel…">${esc(S.draft)}</textarea>
<p class="mono" id="wc" style="margin-top:6px">${wc?wc+(wc===1?' word':' words'):'No notch yet'}</p>
<p class="lbl">Today’s colour · ${cap(S.mood)}</p>
<div class="swatches" role="radiogroup" aria-label="Today’s colour">${MOODS.map(m=>`<button role="radio" data-mood="${m}" aria-checked="${S.mood===m}" aria-label="${cap(m)}"><span style="background:${PAL[m]}"></span></button>`).join('')}</div>
<button class="switch" role="switch" id="share" aria-checked="${S.share}"><span>Share with the grove<small>${S.share?'Your grove sees this line and its colour.':'Only the notch shows. The words stay yours.'}</small></span><span class="track" aria-hidden="true"></span></button>
<button class="cut" id="cut" ${wc?'':'disabled'}>${done?'Redraw today’s notch':'Cut today’s notch'}</button>`;
  }
  const e=entry(p,t);let last=null;for(let n=t;n>t-DAYS;n--){const x=entry(p,n);if(x&&x.shared){last=[n,x];break;}}
  const head=e&&e.shared?`<p class="mono">${esc(e.time)} · shared today</p><p class="quote">“${esc(e.text)}”</p>${reactRow(p.id,t)}`
    :`<p class="status" style="margin-top:8px">${e?'Keeping today to themselves. The notch is there; the words stay theirs.':'Quiet today. No notch yet.'}</p>${last?`<p class="mono" style="margin-top:16px">Last shared · ${esc(short(last[0]))}</p><p class="quote">“${esc(last[1].text)}”</p>${reactRow(p.id,last[0])}`:''}`;
  return `<p class="mono">The Wednesday Grove</p><h2>${esc(p.name)}</h2>${head}`;
}
function renderFocus(animate){
  const el=$('focus');
  if(!S.sel){el.classList.remove('on','enter');el.innerHTML='';$('overview').style.display='';return;}
  const p=P.find(q=>q.id===S.sel);
  if(V.end==null||V.end>today())V.end=today();
  const FH=640,scale=window.innerWidth<=560?120/FW:1;
  const f=focusSVG(p,FH,V.end);
  G={p,FH,scale,ys:f.ys,base:f.base,step:f.step,end:V.end};
  const atToday=V.end===today();
  el.innerHTML=`<button class="back" data-back>← The grove</button>
<div class="fgrid"><div class="ftree"><div id="ftreeSvg">${f.svg}</div><p class="range">${esc(short(V.end-(DAYS-1)))} – ${esc(short(V.end))}</p><p class="hint">Drag along the post to read a day. Scroll on it for earlier weeks.</p>${atToday?'':'<button class="ghost small" data-latest>Back to this week</button>'}</div><div class="ftime" id="ftime" aria-label="Lines beside the notches">${timeline(p,f.ys,FH,scale,V.end)}</div><aside class="fside" aria-live="polite">${sidePanel(p)}</aside></div>`;
  $('overview').style.display='none';
  el.classList.add('on');el.classList.toggle('enter',!!animate);if(animate){clearTimeout(renderFocus.t);renderFocus.t=setTimeout(()=>el.classList.remove('enter'),2400);}
  if(V.pin!=null&&f.ys[V.pin]!=null)showDay(V.pin,true);else V.pin=null;
}
function nearestDay(n){
  const p=G.p;for(const d of [0,-1,1,-2,2]){const m=n+d;if(G.ys[m]!=null&&dayEntry(p,m)&&!dayEntry(p,m).draft)return m;}return null;
}
function showDay(n,pinned){
  const svg=document.querySelector('#ftreeSvg svg'),slip=$('slip');if(!svg||!slip)return;
  const p=G.p,isMe=p.id==='me',e=dayEntry(p,n);if(!e){hideDay();return;}
  svg.classList.add('scrubbing');
  svg.querySelectorAll('.hi').forEach(x=>x.classList.remove('hi'));
  svg.querySelectorAll(`[data-n="${n}"]`).forEach(x=>x.classList.add('hi'));
  const ln=$('scrubLine');ln.setAttribute('y1',G.ys[n]);ln.setAttribute('y2',G.ys[n]);ln.setAttribute('opacity','.85');
  $('ftime').classList.add('reading');
  document.querySelectorAll('#ftime .row').forEach(r=>r.classList.toggle('cur',+r.dataset.day===n));
  const d=fromNum(n),when=`${WD[d.getDay()]} · ${MON[d.getMonth()]} ${d.getDate()}${e.time?' · '+e.time:''}`;
  const canSee=isMe||e.shared;
  let foot='';
  if(!isMe&&e.shared)foot=reactRow(p.id,n);
  if(isMe&&e.shared){const got=P.slice(1).filter((q,i)=>rnd(n,i+20)<.45).map((q,i)=>`${esc(q.name)} said <b>${['Hug','Me too','Lovely'][Math.floor(rnd(n,q.seed+30)*3)]}</b>`);foot=`<p class="got">${got.join(' · ')||'No reactions yet'}</p>`;}
  slip.innerHTML=`<div class="sh"><button data-step="-1" aria-label="Earlier day">‹</button><span class="mono">${esc(when)}</span><button data-step="1" aria-label="Later day">›</button>${pinned?'<button data-unpin aria-label="Close">×</button>':''}</div>
<p class="st"><span class="sw" style="background:${canSee?PAL[e.mood]:'transparent'};${canSee?'':'border:1px dashed var(--soft)'}"></span>${canSee?cap(e.mood)+' · '+(e.shared?'shared':'kept to yourself'):'Kept to themselves'}</p>
<p class="sx${canSee?'':' priv'}">${canSee?esc(e.text):'The notch is there; the words stay theirs.'}</p>${foot}`;
  slip.hidden=false;slip.classList.toggle('pinned',!!pinned);
  const y=Math.min(Math.max(G.ys[n]*G.scale-48,0),G.FH*G.scale-slip.offsetHeight);
  slip.style.top=y+'px';
}
function hideDay(){
  const svg=document.querySelector('#ftreeSvg svg');if(svg){svg.classList.remove('scrubbing');svg.querySelectorAll('.hi').forEach(x=>x.classList.remove('hi'));}
  const ln=$('scrubLine');if(ln)ln.setAttribute('opacity','0');
  $('ftime')?.classList.remove('reading');document.querySelectorAll('#ftime .row.cur').forEach(r=>r.classList.remove('cur'));
  const slip=$('slip');if(slip){slip.hidden=true;slip.innerHTML='';}
}
function pinDay(n){
  if(n==null)return;const lo=V.end-(DAYS-1);
  if(n<lo||n>V.end){V.end=Math.min(today(),n+DAYS-4);V.pin=n;renderFocus(false);return;}
  V.pin=n;showDay(n,true);
}
function stepDay(dir){
  if(V.pin==null)return;const p=G.p,limit=today()-182;
  for(let n=V.pin+dir;n>=limit&&n<=today();n+=dir){const e=dayEntry(p,n);if(e&&!e.draft){pinDay(n);return;}}
}
function dayAtPointer(ev){
  const svg=ev.target.closest('#ftreeSvg svg');if(!svg)return null;
  const b=svg.getBoundingClientRect(),y=(ev.clientY-b.top)*G.FH/b.height;
  const i=Math.round((G.base-26-y)/G.step);if(i<0||i>DAYS-1)return null;
  return nearestDay(G.end-(DAYS-1)+i);
}
/* ---------- rings ---------- */
function renderRings(){
  const defs=P.map((p,i)=>`<filter id="wr${i}" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="2" seed="${5+i}" result="n"/><feGaussianBlur in="SourceGraphic" stdDeviation="3" result="b"><animate attributeName="stdDeviation" to="4.6" dur=".9s" begin="indefinite" fill="freeze" calcMode="spline" keySplines=".2 .7 .3 1" keyTimes="0;1"/><animate attributeName="stdDeviation" to="3" dur=".6s" begin="indefinite" fill="freeze"/></feGaussianBlur><feDisplacementMap in="b" in2="n" scale="12" xChannelSelector="R" yChannelSelector="G"><animate attributeName="scale" to="24" dur="1.1s" begin="indefinite" fill="freeze" calcMode="spline" keySplines=".2 .7 .3 1" keyTimes="0;1"/><animate attributeName="scale" to="12" dur=".7s" begin="indefinite" fill="freeze"/></feDisplacementMap></filter>`).join('')
   +`<filter id="bloomR" x="-30%" y="-30%" width="160%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".025" numOctaves="2" seed="9" result="n"/><feGaussianBlur in="SourceGraphic" stdDeviation="7" result="b"/><feDisplacementMap in="b" in2="n" scale="34" xChannelSelector="R" yChannelSelector="G"/></filter>`;
  $('ringsSvg').innerHTML=`<defs>${defs}</defs>`+P.map((p,i)=>{
    const cx=100+i*200,rs=ringsFor(p,26);
    const ring=(r,k,wd)=>`<circle cx="${cx}" cy="190" r="${(8+(25-k)*3.3).toFixed(1)}" fill="none" stroke="${r.col?PAL[r.col]:r.wrote?'#D2CCC1':'#E7E3DB'}" stroke-width="${wd(r)}" opacity="${r.col?.95:.85}"/>`;
    const rings=rs.map((r,k)=>ring(r,k,r=>r.wrote?2.4:1)).join('');
    const bloom=rs.map((r,k)=>r.col?ring(r,k,()=>5.5):'').join('');
    const a=-Math.PI/2+(rnd(i,3)-.5)*1.2;
    const lab=p.id==='me'?`<g transform="rotate(-4 ${cx} 330)"><rect x="${cx-15}" y="315" width="30" height="30" rx="2" fill="#A8443A"/><text x="${cx}" y="336" text-anchor="middle" font-family="Instrument Serif, serif" font-size="16" fill="#FAF9F6">Me</text></g>`
      :`<text x="${cx}" y="336" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" letter-spacing="1.6" fill="#1F1E1C">${p.name.toUpperCase()}</text>`;
    return `<g class="disc" data-i="${i}"><circle class="halo" cx="${cx}" cy="190" r="96" fill="${PAL[p.fav[0]]}" filter="url(#bleed)"/><g class="bloom" filter="url(#bloomR)" style="mix-blend-mode:multiply">${bloom}</g><g filter="url(#wr${i})">${rings}</g><circle cx="${cx}" cy="190" r="4" fill="#1F1E1C"/><line x1="${cx}" y1="190" x2="${(cx+Math.cos(a)*96).toFixed(1)}" y2="${(190+Math.sin(a)*96).toFixed(1)}" stroke="#1F1E1C" stroke-width="1.6" stroke-linecap="round" opacity=".7" filter="url(#ink)"/>${lab}</g>`;
  }).join('');
  hoverDisc=-1;
}
let hoverDisc=-1;
function setDisc(i){
  if(i===hoverDisc)return;
  const svg=$('ringsSvg');
  const go=(j,on)=>{if(j<0)return;const g=svg.querySelector(`.disc[data-i="${j}"]`);if(g)g.classList.toggle('wet',on);
    const f=svg.querySelector('#wr'+j);if(!f)return;
    f.querySelectorAll('animate').forEach((an,x)=>{if(x%2===(on?0:1))try{an.beginElement();}catch(e){}});};
  go(hoverDisc,false);go(i,true);hoverDisc=i;
}
function discAt(ev){
  const svg=$('ringsSvg'),pt=svg.createSVGPoint();pt.x=ev.clientX;pt.y=ev.clientY;const q=pt.matrixTransform(svg.getScreenCTM().inverse());
  const i=Math.round((q.x-100)/200);if(i<0||i>4)return -1;return Math.hypot(q.x-(100+i*200),q.y-190)<=104?i:-1;
}
/* ---------- views & swipe ---------- */
const views=$('views');
function fitHeight(){const pane=$(S.view==='grove'?'pane-grove':'pane-rings');views.style.height=pane.offsetHeight+'px';}
function setTabs(){['grove','rings'].forEach(v=>$('tab-'+v).setAttribute('aria-selected',S.view===v));}
function goView(v,smooth=true){S.view=v;setTabs();save();const i=v==='grove'?0:1;views.scrollTo({left:i*views.clientWidth,behavior:smooth?'smooth':'auto'});fitHeight();}
let st;
views.addEventListener('scroll',()=>{clearTimeout(st);st=setTimeout(()=>{const v=Math.round(views.scrollLeft/views.clientWidth)?'rings':'grove';if(v!==S.view){S.view=v;setTabs();save();}fitHeight();},90);});
let drag=null,dragged=false;
views.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='mouse'||e.button!==0||e.target.closest('textarea,input,.fside,#ftreeSvg,.slip,.ftime'))return;
  drag={x:e.clientX,left:views.scrollLeft};dragged=false;
});
window.addEventListener('pointermove',e=>{
  if(!drag)return;const dx=e.clientX-drag.x;
  if(!dragged&&Math.abs(dx)>8){dragged=true;views.classList.add('drag');}
  if(dragged)views.scrollLeft=drag.left-dx;
});
window.addEventListener('pointerup',e=>{
  if(!drag)return;const dx=e.clientX-drag.x;views.classList.remove('drag');
  if(dragged){const cur=S.view==='grove'?0:1;let i=cur;if(dx<-60)i=1;else if(dx>60)i=0;goView(i?'rings':'grove');}
  drag=null;setTimeout(()=>dragged=false,0);
});
views.addEventListener('click',e=>{if(dragged){e.stopPropagation();e.preventDefault();}},true);

/* hover peek */
$('grove').addEventListener('pointerover',e=>{const b=e.target.closest('.hit');if(b)$('post-'+b.dataset.id)?.classList.add('peek');});
$('grove').addEventListener('pointerout',e=>{const b=e.target.closest('.hit');if(b)$('post-'+b.dataset.id)?.classList.remove('peek');});
$('grove').addEventListener('focusin',e=>{const b=e.target.closest('.hit');if(b)$('post-'+b.dataset.id)?.classList.add('peek');});
$('grove').addEventListener('focusout',e=>{const b=e.target.closest('.hit');if(b)$('post-'+b.dataset.id)?.classList.remove('peek');});

function render(animate){renderOverview();renderFocus(animate);renderRings();setTabs();requestAnimationFrame(fitHeight);}
let tt;
function toast(msg){const t=$('toast');t.textContent=msg;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2800);}
function openPost(id){S.sel=id;V.end=today();V.pin=null;render(true);window.scrollTo({top:views.offsetTop-8,behavior:'smooth'});if(id==='me')setTimeout(()=>$('entry')?.focus({preventScroll:true}),700);}

document.addEventListener('click',ev=>{
  const b=ev.target.closest('button');if(!b)return;
  if(b.classList.contains('hit')){openPost(b.dataset.id);return;}
  if(b.hasAttribute('data-back')){S.sel=null;V.pin=null;render(false);return;}
  if(b.dataset.step){stepDay(+b.dataset.step);return;}
  if(b.hasAttribute('data-unpin')){V.pin=null;hideDay();return;}
  if(b.hasAttribute('data-latest')){V.end=today();V.pin=null;renderFocus(false);return;}
  if(b.dataset.day){const n=+b.dataset.day;if(V.pin===n){V.pin=null;hideDay();}else pinDay(n);return;}
  if(b.dataset.mood){S.mood=b.dataset.mood;save();renderFocus(false);return;}
  if(b.dataset.react){const [pid,n,k]=b.dataset.react.split('|');const key=pid+'|'+n;S.react[key]=S.react[key]===k?null:k;save();if(V.pin!=null)showDay(V.pin,true);return;}
  switch(b.id){
    case 'share':S.share=!S.share;save();renderFocus(false);break;
    case 'cut':{const t=today();const txt=S.draft.trim();if(!txt)return;const was=!!S.mine[t];const now=new Date();
      S.mine[t]={text:txt,words:words(txt),mood:S.mood,shared:S.share,time:clock(now.getHours(),now.getMinutes())};save();freshDay=t;render(false);freshDay=null;
      toast(was?'Today’s notch is redrawn.':(S.share?'Today’s notch is cut. Your colour joined the sky.':'Today’s notch is cut. The words stay yours.'));break;}
    case 'tab-grove':goView('grove');break;
    case 'tab-rings':goView('rings');break;
    case 'invite':toast('Invites need the online version. This demo runs only in your browser.');break;
    case 'signin':toast('Accounts arrive with the online version. Nothing here leaves your browser.');break;
    case 'nextDay':S.offset++;S.draft='';V.end=today();V.pin=null;save();render(!!S.sel);toast('A new day. Yesterday’s ink has dried.');break;
    case 'reset':try{localStorage.removeItem(KEY);localStorage.removeItem('notch-demo-v1');}catch(e){}S=fresh0();V.end=null;V.pin=null;render(false);goView('grove');toast('Demo reset.');break;
  }
});
let typing;
document.addEventListener('input',ev=>{
  if(ev.target.id!=='entry')return;
  S.draft=ev.target.value;const wc=words(S.draft);
  $('wc').textContent=wc?wc+(wc===1?' word':' words'):'No notch yet';
  $('cut').disabled=!wc;
  clearTimeout(typing);typing=setTimeout(()=>{
    const tr=$('ftreeSvg');if(tr&&G){tr.innerHTML=focusSVG(P[0],640,V.end).svg;if(V.pin!=null)showDay(V.pin,true);}renderOverview();save();
  },120);
});
document.addEventListener('keydown',ev=>{
  if(ev.key==='Escape'&&S.sel&&ev.target.id!=='entry'){if(V.pin!=null){V.pin=null;hideDay();}else{S.sel=null;render(false);}}
  if(V.pin!=null&&S.sel&&ev.target.id!=='entry'&&!ev.target.closest('[role=tab]')&&(ev.key==='ArrowLeft'||ev.key==='ArrowRight')){ev.preventDefault();stepDay(ev.key==='ArrowLeft'?-1:1);}
  const tab=ev.target.closest&&ev.target.closest('[role=tab]');
  if(tab&&(ev.key==='ArrowRight'||ev.key==='ArrowLeft')){goView(S.view==='grove'?'rings':'grove');$('tab-'+S.view).focus();}
});
window.addEventListener('resize',()=>{views.scrollLeft=(S.view==='grove'?0:1)*views.clientWidth;fitHeight();});
new ResizeObserver(fitHeight).observe($('pane-grove'));
const focusEl=$('focus');
focusEl.addEventListener('pointermove',ev=>{if(!G||V.pin!=null)return;const n=dayAtPointer(ev);if(n!=null)showDay(n,false);});
focusEl.addEventListener('pointerout',ev=>{if(V.pin!=null)return;if(ev.target.closest('#ftreeSvg')&&!ev.relatedTarget?.closest?.('#ftreeSvg'))hideDay();});
focusEl.addEventListener('click',ev=>{if(!ev.target.closest('#ftreeSvg svg'))return;const n=dayAtPointer(ev);if(n==null)return;if(V.pin===n){V.pin=null;showDay(n,false);}else pinDay(n);});
let wheelT=0;
focusEl.addEventListener('wheel',ev=>{
  if(!ev.target.closest('#ftreeSvg'))return;ev.preventDefault();
  const now=Date.now();if(now-wheelT<320)return;wheelT=now;
  const lim=today()-182,old=V.end;
  V.end=ev.deltaY>0?Math.max(lim,V.end-7):Math.min(today(),V.end+7);
  if(V.end!==old){if(V.pin!=null&&(V.pin<V.end-(DAYS-1)||V.pin>V.end))V.pin=null;renderFocus(false);}
},{passive:false});
$('ringsSvg').addEventListener('pointermove',ev=>{if(ev.pointerType==='mouse')setDisc(discAt(ev));});
$('ringsSvg').addEventListener('pointerleave',()=>setDisc(-1));
$('ringsSvg').addEventListener('click',ev=>{
  const svg=$('ringsSvg'),pt=svg.createSVGPoint();pt.x=ev.clientX;pt.y=ev.clientY;const q=pt.matrixTransform(svg.getScreenCTM().inverse());
  const i=Math.round((q.x-100)/200);if(i<0||i>4)return;const dist=Math.hypot(q.x-(100+i*200),q.y-190);if(dist>100)return;
  const k=Math.max(0,Math.min(25,25-Math.round((dist-8)/3.3)));const p=P[i],t=today();
  S.sel=p.id;V.end=t-k*7;V.pin=null;
  for(let n=V.end;n>V.end-7;n--){const e=entry(p,n);if(e&&(p.id==='me'||e.shared)){V.pin=n;break;}}
  if(V.pin==null)for(let n=V.end;n>V.end-7;n--){if(entry(p,n)){V.pin=n;break;}}
  goView('grove');render(true);window.scrollTo({top:views.offsetTop-8,behavior:'smooth'});
});
render(false);
requestAnimationFrame(()=>goView(S.view,false));
}
