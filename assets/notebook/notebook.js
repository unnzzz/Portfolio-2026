/* Notebook: journal (flip-through book with photos), photo-a-day calendar, bucket list and trips map.
   Author: Unnati Bukhariya · Created: 2026-12-15 · Last updated: 2026-12-16 (v166)
   Change history:
   - 2026-12-16 (v166): calendar: every photo day has its own picture, November and December never share one (month photos on their real dates, the rest from the whole camera roll); a few days are short silent video loops.
   - 2026-12-16 (v156): ticked: Write and direct my own short films, Act in a film, Learn tattoo art, Psychology, Zip line, See the
     northern lights, Volunteer with an NGO, Donate books and toys.
   - 2026-12-16 (v155): 2027 and Goals read as a checklist again: ruled rows, empty tick boxes, running numbers.
   - 2026-12-16 (v154): bucket list redesigned (numbered 2027 list, colour-coded goal chips, postcard places) in
     Instrument Serif and Inter; nothing marked done; personal and childish items removed, two-in-one items split,
     everything reworded professionally.
   - 2026-12-16 (v153): bucket list filled from her notebooks: 2027 explore list, things to do (grouped, childhood
     wishes rewritten, silly ones left out) and places to see; tabs inside the page.
   - 2026-12-16 (v145): the lock sits where a real diary lock does: the book has a back cover and a page block, and
     the strap runs from the back cover over the page edge to a clasp on the front, with the padlock on the edge.
   - 2026-12-16 (v144): the journal padlock is silver and three-dimensional (shaded shackle, body, side and keyhole).
   - 2026-12-16 (v143): the calendar stays on November and December 2026 (arrows stop at both ends).
   - 2026-12-16 (v143): the journal is locked for visitors: a Starry Night cover in simple shapes, a strap and padlock,
     and a note that it unlocks soon.
   - 2026-12-16 (v141): no mention of the city on the calendar (title, polaroid, sticky note).
   - 2026-12-16 (v140): November and December are a scrapbook calendar: paper sheet, binder clip, thin dark grid,
     photos filling most days, stickers and doodles on the rest, a paper-clipped polaroid and a sticky note.
   - 2026-12-16 (v138): calendar photos and stickers no longer open big when clicked.
   - 2026-12-16 (v137): November and December use the usual calendar look, filled with Ann Arbor photos and a few
                        cut-out stickers over the grid (the recap layout is no longer used).
   - 2026-12-16 (v137): The Trips tab shows the Places I've been page (map, photos that change with the place picked).
   - 2026-12-16 (v135): November and December 2026 show as recap calendars: photos from Unnati's camera roll on the day
                        they were taken, some cut out as stickers, some as photo squares, with little shapes on empty days.
   - 2026-12-15: Created. Entries live in the artifact's shared db (only the owner can write); on GitHub Pages it
                 reads assets/notebook/notebook.json. Photos are uploaded with the assets capability.   - 2026-12-15 (v119): Journal starts closed and opens when you tap the cover; inside cover and a hello page;
                 blank dated pages to flip through until real entries are added.
   */
(()=>{
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl=u=>{u=String(u||'');return /^https:\/\//.test(u)||/^\/_blob\//.test(u)||/^assets\//.test(u)?u:''};
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const WD=['SUN','MON','TUE','WED','THU','FRI','SAT'];
const S={db:null,assets:null,owner:false,data:{journal:[],bucket:[],trips:[],days:[]},tab:'journal',page:-2,cal:null,pick:null};
const today=new Date();S.cal={y:2026,m:11};/* (v143) the calendar only shows November and December 2026 */
const root=document.createElement('div');root.id='nb';root.setAttribute('role','dialog');root.setAttribute('aria-label','Notebook');document.body.appendChild(root);
root.innerHTML=`<div class="nb-top"><button data-nb-close>← Back to the room</button><div class="nb-tabs">${[['journal','Journal'],['calendar','Calendar'],['bucket','Bucket list'],['trips','Trips']].map(([k,t])=>`<button data-tab="${k}">${t}</button>`).join('')}</div><span class="nb-own" hidden>Editing as Unnati</span></div><div class="nb-wrap" id="nbBody"></div>`;
const body=$('#nbBody');
const entries=()=>[...S.data.journal].filter(e=>e&&e.date).sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:(a.at||0)-(b.at||0));
const pics=e=>(e.photos||[]).map(p=>safeUrl(typeof p==='string'?p:p.url)).filter(Boolean);
const fmt=d=>{const [y,m,dd]=d.split('-').map(Number);const dt=new Date(y,m-1,dd);return {nice:`${MONTHS[m-1]} ${dd}, ${y}`,wd:dt.toLocaleDateString('en-US',{weekday:'long'})}};
/* ---------- journal ---------- */
function pageHTML(kind,e,side){
 if(kind==='cover')return `<div class="nbp ${side} ncover"><div class="nbp-in"><span class="tape"></span><div><h3>unnati's<br>journal</h3><p>${entries().length?entries().length+' entries · flip through':'pages coming soon'}</p></div></div></div>`;
 if(kind==='inside')return `<div class="nbp ${side} ngrid"><div class="nbp-in"><div class="j-empty">${S.owner?'Tap “New entry” to write your first page ✿':'Nothing written here yet.<br>Check back soon ✿'}</div></div></div>`;
 if(kind==='blank')return `<div class="nbp ${side} ngrid"><div class="nbp-in"><div class="j-empty">the end, for now ✿</div></div></div>`;
 const f=fmt(e.date);
 if(kind==='pics'){const P=pics(e);return `<div class="nbp ${side} ngrid"><div class="nbp-in"><div class="j-date">${esc(f.nice)}</div><div class="j-day">${esc(f.wd)}</div><div class="pols">${P.slice(0,3).map((u,k)=>`<figure class="pol p${k}"><img loading="lazy" src="${esc(u)}" alt=""></figure>`).join('')||'<span class="stk" style="left:30%;top:30%">✿ no photos today ✿</span>'}</div></div></div>`}
 return `<div class="nbp ${side} nlined"><div class="nbp-in"><div class="j-title">${esc(e.title||'Untitled')}</div><div class="j-text">${esc(e.text||'')}</div>${S.owner?`<div class="j-own"><button data-edit="${esc(e.id)}">Edit</button><button data-del="journal/${esc(e.id)}">Delete</button></div>`:''}</div></div>`}
/* (v119) the journal starts closed; open the cover, then flip. Without entries yet it shows blank dated pages. */
const PH=[['January','A new notebook. First page, first line.'],['March','Things I want to remember from this year.'],['June','Notes from the road, tickets, little drawings.']];
function phPages(i,side){const [m,t]=PH[i];return side==='nl'?`<div class="nbp nl ngrid"><div class="nbp-in"><div class="j-date">${m} 2026</div><div class="j-day">soon</div><div class="pols"><figure class="pol p0 ph"><span>photo</span></figure><figure class="pol p1 ph"><span>photo</span></figure></div></div></div>`:`<div class="nbp nr nlined"><div class="nbp-in"><div class="j-title">${esc(t)}</div><div class="j-text ph">This page is still blank. Come back soon ✿</div></div></div>`}
const npages=()=>{const n=entries().length;return n||PH.length};
function spread(i){const E=entries();
 if(i<=-2)return ['<div class="nbp nl nghost"></div>',pageHTML('cover',null,'nr')];
 if(i===-1)return [`<div class="nbp nl ninside"><div class="nbp-in"><div class="j-own-name">this journal belongs to<br><b>unnati</b></div><div class="j-empty">if found, please return ✿</div></div></div>`,`<div class="nbp nr nlined"><div class="nbp-in"><div class="j-title">hi, you found my journal</div><div class="j-text">Days, photos and small things I want to keep. Flip with the arrows, your arrow keys or a swipe.</div></div></div>`];
 if(i>=npages())return [pageHTML('blank',null,'nl'),pageHTML('blank',null,'nr')];
 if(!E.length)return [phPages(i,'nl'),phPages(i,'nr')];
 return [pageHTML('pics',E[i],'nl'),pageHTML('text',E[i],'nr')]}
/* (v143) the journal is locked for now: a cover in the spirit of Van Gogh's The Starry Night (1889) built from simple
   shapes (swirls, a crescent moon, ringed stars, a cypress, a little village), a strap with a padlock, and a note
   that it unlocks soon. Unnati (signed in as owner) still gets the real journal. */
const STARRY=`<svg viewBox="0 0 400 540" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <defs><linearGradient id="sn-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16307a"/><stop offset=".6" stop-color="#2450a8"/><stop offset="1" stop-color="#1b3a86"/></linearGradient></defs>
 <rect width="400" height="540" fill="url(#sn-sky)"/>
 <g fill="none" stroke-linecap="round">
  <path d="M-10 170C60 120 120 210 190 160S300 90 330 150 260 230 210 205" stroke="#7fb0f0" stroke-width="16" opacity=".75"/>
  <path d="M-10 170C60 120 120 210 190 160S300 90 330 150 260 230 210 205" stroke="#cfe2ff" stroke-width="4" opacity=".8"/>
  <path d="M215 205c-25-15-20-45 8-48 30-3 40 30 14 40" stroke="#a9cbff" stroke-width="10" opacity=".85"/>
  <path d="M-10 250C80 220 150 280 260 245S390 230 420 250" stroke="#5f8fe0" stroke-width="12" opacity=".6"/>
  <path d="M20 95c40-20 80-5 110-25" stroke="#7fb0f0" stroke-width="7" opacity=".55"/>
  <path d="M250 300c50-18 100-5 160-22" stroke="#7fb0f0" stroke-width="7" opacity=".5"/>
 </g>
 <g><circle cx="335" cy="70" r="46" fill="#f6d24a" opacity=".25"/><circle cx="335" cy="70" r="34" fill="#f6d24a" opacity=".35"/>
  <path d="M352 48a26 26 0 1 0 6 40a21 21 0 1 1-6-40z" fill="#ffd84d"/></g>
 <g fill="#ffe27a">${[[60,60,9],[150,40,7],[235,95,8],[110,215,7],[300,230,9],[30,300,6],[190,290,6]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r*2.3}" fill="#f6d24a" opacity=".22"/><circle cx="${x}" cy="${y}" r="${r*1.5}" fill="none" stroke="#ffe27a" stroke-width="2" opacity=".7"/><circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
 <path d="M0 410C60 380 120 400 180 385S300 360 400 380V540H0z" fill="#1d3f74"/>
 <path d="M0 440C80 420 160 445 240 430S350 415 400 425V540H0z" fill="#16305c"/>
 <g fill="#0f2348">${[[150,430,22,16],[180,425,18,20],[205,432,24,14],[235,428,20,18],[262,434,22,14],[290,430,18,16],[318,436,20,12]].map(([x,y,w,h])=>`<rect x="${x}" y="${y-h}" width="${w}" height="${h}"/><path d="M${x-2} ${y-h}l${w/2+2} -9 ${w/2+2} 9z"/>`).join('')}
  <path d="M222 432v-44l5-22 5 22v44z"/></g>
 <g fill="#ffd84d">${[[156,422],[186,414],[212,424],[241,418],[268,426],[296,421]].map(([x,y])=>`<rect x="${x}" y="${y}" width="4" height="4"/>`).join('')}</g>
 <path d="M70 540C60 470 52 420 62 360 70 300 58 250 78 190 86 240 96 260 92 320 104 300 110 340 102 380 116 420 112 480 118 540z" fill="#16241c"/>
 <path d="M78 200c6 40 2 80 10 120M70 300c8 40 4 90 14 130" stroke="#2c4a34" stroke-width="5" fill="none" stroke-linecap="round"/>
</svg>`;
function renderLocked(){body.innerHTML=`<div class="nb-hd"><div><h2>Journal</h2><p>Some pages are just for me, for now.</p></div></div>
 <div class="jl"><div class="jl-wrap"><i class="jl-back"></i><i class="jl-pages"></i><div class="jl-book"><div class="jl-art">${STARRY}</div><div class="jl-label"><b>Journal</b><span>Unnati Bukhariya</span></div></div>
  <div class="jl-strap"><i class="jl-hasp"></i><div class="jl-lock" role="img" aria-label="Locked"><svg viewBox="0 0 80 100">
 <defs>
  <linearGradient id="jl-sh" x1="0" x2="1"><stop offset="0" stop-color="#6f757d"/><stop offset=".25" stop-color="#f4f6f8"/><stop offset=".45" stop-color="#b9bec5"/><stop offset=".75" stop-color="#e3e6ea"/><stop offset="1" stop-color="#5d636b"/></linearGradient>
  <linearGradient id="jl-bd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fafbfc"/><stop offset=".35" stop-color="#c9cdd3"/><stop offset=".6" stop-color="#9aa0a8"/><stop offset="1" stop-color="#5b6168"/></linearGradient>
  <linearGradient id="jl-side" x1="0" x2="1"><stop offset="0" stop-color="#7d838b"/><stop offset="1" stop-color="#3f444a"/></linearGradient>
  <radialGradient id="jl-kh" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#1c1f23"/><stop offset="1" stop-color="#05060a"/></radialGradient>
 </defs>
 <ellipse cx="40" cy="95" rx="30" ry="4" fill="rgba(0,0,0,.35)"/>
 <path d="M20 46V30a20 20 0 0 1 40 0v16" fill="none" stroke="#4a4f55" stroke-width="11" stroke-linecap="round"/>
 <path d="M20 46V30a20 20 0 0 1 40 0v16" fill="none" stroke="url(#jl-sh)" stroke-width="9" stroke-linecap="round"/>
 <path d="M23 30a17 17 0 0 1 17-17" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/>
 <path d="M66 46h4a4 4 0 0 1 4 4v34a8 8 0 0 1-8 8h-2z" fill="url(#jl-side)"/>
 <rect x="8" y="44" width="60" height="48" rx="9" fill="url(#jl-bd)"/>
 <rect x="8.5" y="44.5" width="59" height="47" rx="8.5" fill="none" stroke="#4d5359" stroke-width="1"/>
 <rect x="12" y="48" width="52" height="8" rx="4" fill="#fff" opacity=".55"/>
 <path d="M14 86h48" stroke="#3f444a" stroke-width="1.5" opacity=".5"/>
 <circle cx="38" cy="64" r="6.5" fill="url(#jl-kh)"/><path d="M35 68h6l2 13h-10z" fill="url(#jl-kh)"/>
 <circle cx="36.5" cy="62.5" r="1.6" fill="#fff" opacity=".35"/>
 <circle cx="14" cy="88" r="1.3" fill="#5b6168"/><circle cx="62" cy="88" r="1.3" fill="#5b6168"/><circle cx="14" cy="50" r="1.3" fill="#8a9098"/><circle cx="62" cy="50" r="1.3" fill="#8a9098"/>
</svg></div></div></div></div>
 <p class="jl-note">Journal unlocks soon.</p></div>`}
function renderJournal(){if(!S.owner)return renderLocked();const E=entries(),N=npages();if(S.page>N)S.page=N;const [l,r]=spread(S.page);
 body.innerHTML=`<div class="nb-hd"><div><h2>Journal</h2><p>Flip through with the arrows, your arrow keys or a swipe.</p></div>${S.owner?'<button class="nb-btn" data-new>+ New entry</button>':''}</div>
 <div class="book${S.page<=-2?' closed':''}" id="book">${l}${r}</div>
 <div class="j-ctl"><button data-turn="-1" aria-label="Previous page" ${S.page<=-2?'disabled':''}>‹</button><span>${S.page<=-2?'Tap the cover to open':S.page===-1?'Inside cover':S.page>=N?'The end':`${S.page+1} / ${N}`}</span><button data-turn="1" aria-label="Next page" ${S.page>=N?'disabled':''}>›</button></div>`}
let turning=false;
function turn(d){const to=S.page+d;if(turning||to<-2||to>npages())return;
 if(matchMedia('(max-width:860px)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches){S.page=to;renderJournal();return}
 turning=true;const book=$('#book');if(S.page<=-2||to<=-2)book.classList.toggle('closed',to<=-2);const cur=spread(S.page),nxt=spread(to);const leaf=document.createElement('div');
 if(d>0){leaf.className='leaf fw';leaf.innerHTML=cur[1].replace('nbp nr','nbp nfront')+nxt[0].replace('nbp nl','nbp nback');book.querySelector('.nbp.nr').outerHTML=nxt[1]}
 else{leaf.className='leaf bw';leaf.innerHTML=cur[0].replace('nbp nl','nbp nfront')+nxt[1].replace('nbp nr','nbp nback');book.querySelector('.nbp.nl').outerHTML=nxt[0]}
 book.appendChild(leaf);requestAnimationFrame(()=>requestAnimationFrame(()=>leaf.classList.add('go')));
 setTimeout(()=>{S.page=to;turning=false;renderJournal()},880)}
/* ---------- calendar ---------- */
function dayPhotos(){const map={};entries().forEach(e=>{const P=pics(e);if(P.length&&!map[e.date])map[e.date]={src:P[0],cap:e.title||'',entry:e.id}});
 S.data.days.forEach(d=>{const P=pics(d);if(P.length&&!map[d.id])map[d.id]={src:P[0],cap:d.caption||''}});return map}
const pad=n=>String(n).padStart(2,'0');
/* (v135) recap months: photos from Unnati's camera roll placed on the day they were taken, some cut out as stickers,
   some as plain photo squares, with little shapes on the empty days (assets/places/places.json → days) */
let RECAP=null,A2=[],ALLPH=[];fetch('assets/places/places.json').then(r=>r.json()).then(j=>{RECAP=j.days||{};ALLPH=(j.places||[]).flatMap(p=>p.items.map(i=>({id:i[0],v:!!i[1],d:i[2]||''})));const a=(j.places||[]).find(p=>p.id==='a2');A2=a?a.items.filter(i=>!i[1]).map(i=>i[0]):[];if(S.tab==='calendar')render()}).catch(()=>{RECAP={}});
const DECO=['<svg viewBox="0 0 40 40"><path d="M20 2l4 13 14-1-11 8 6 13-13-8-13 8 6-13L2 14l14 1z" fill="#8fb4ec"/></svg>','<svg viewBox="0 0 40 40"><g fill="#a3171c">'+[0,45,90,135].map(a=>`<ellipse cx="20" cy="20" rx="5" ry="17" transform="rotate(${a} 20 20)"/>`).join('')+'</g></svg>','<svg viewBox="0 0 40 40"><path d="M2 20a18 18 0 0 1 36 0z" fill="#a3171c"/><path d="M2 22a18 18 0 0 0 36 0z" fill="#8fb4ec"/></svg>','<svg viewBox="0 0 40 40"><path d="M20 0c2 12 8 18 20 20-12 2-18 8-20 20-2-12-8-18-20-20 12-2 18-8 20-20z" fill="#8fb4ec"/></svg>'];
function recapMonth(y,m){if(!RECAP)return null;const pre=`${y}-${pad(m+1)}`;const ks=Object.keys(RECAP).filter(k=>k.startsWith(pre));return ks.length?ks:null}
function renderRecap(y,m){const first=new Date(y,m,1).getDay(),days=new Date(y,m+1,0).getDate();let cells='';
 const lead=(first+6)%7;for(let i=0;i<lead;i++)cells+=`<div class="rc-d out">${i===1?`<i class="rc-deco">${DECO[1]}</i>`:''}</div>`;
 for(let d=1;d<=days;d++){const k=`${y}-${pad(m+1)}-${pad(d)}`,P=RECAP[k]||[];let inner='';
  if(P.length){const [id,kind]=P[0];inner+=kind==='tile'?`<img class="rc-fill" src="assets/places/s/${id}.webp" alt="" data-big="${id}" data-v="${P[0][2]==='vid'?1:0}">`:`<img class="rc-st" style="--r:${((d*29)%13-6)}deg" src="assets/places/s/${id}.webp" alt="" data-big="${id}" data-v="${P[0][2]==='vid'?1:0}">`;
   P.slice(1).forEach(([id,kd,kv],j)=>{inner+=`<img class="rc-st rc-x${j}" style="--r:${((d*17+j*11)%15-7)}deg" src="assets/places/s/${id}.webp" alt="" data-big="${id}" data-v="${kv==='vid'?1:0}">`})}
  else if((d*7)%5===0)inner=`<i class="rc-blk" style="background:${d%2?'#a3171c':'#8fb4ec'}"></i>`;else if((d*13)%9===0)inner=`<i class="rc-deco">${DECO[d%4]}</i>`;
  cells+=`<div class="rc-d${P.length?' has':''}"><b>${d}</b>${inner}</div>`}
 const tail=(7-((lead+days)%7))%7;for(let i=0;i<tail;i++)cells+=`<div class="rc-d out">${i===tail-1?`<i class="rc-deco">${DECO[3]}</i>`:''}</div>`;
 body.innerHTML=`<div class="rc"><div class="rc-nav"><button data-cal="-1" aria-label="Previous month">‹</button><button data-cal="1" aria-label="Next month">›</button></div>
 <div class="rc-hd"><span>${MONTHS[m].toLowerCase()}</span><i>${DECO[1].replace('#a3171c','#a3171c')}</i><span>recap</span></div>
 <div class="rc-wd">${['mon','tue','wed','thu','fri','sat','sun'].map(w=>`<span>${w}</span>`).join('')}</div><div class="rc-grid">${cells}</div>
 <p class="nb-note">Photos from my camera roll, on the day I took them. Tap one to see it big.</p></div>`}
/* (v138) photos never open big: no lightbox */
/* (v140) November and December 2026: a scrapbook calendar like a printed photo calendar. A paper sheet with a
   binder clip, thin dark grid, photos filling most days, cut-out stickers and little hand-drawn doodles on
   the rest, a paper-clipped polaroid and a sticky note. Photos are not clickable. */
const DOOD=[`<svg viewBox="0 0 60 60"><path d="M30 4l6 18 19 1-15 11 6 19-16-11-16 11 6-19L5 23l19-1z" fill="#1d1b20"/></svg>`,
 `<svg viewBox="0 0 60 60" fill="none" stroke="#e0342b" stroke-width="4" stroke-linecap="round"><path d="M30 52C8 36 6 18 18 13c7-3 12 3 12 8 0-5 5-11 12-8 12 5 10 23-12 39z"/></svg>`,
 `<svg viewBox="0 0 80 40" fill="none" stroke="#1d1b20" stroke-width="3" stroke-linecap="round"><path d="M4 30C20 8 44 6 70 18"/><path d="M60 8l11 10-14 4"/></svg>`,
 `<svg viewBox="0 0 60 60" fill="none" stroke="#3a6fd6" stroke-width="3.5" stroke-linecap="round"><path d="M30 6v48M6 30h48M13 13l34 34M47 13L13 47"/></svg>`,
 `<svg viewBox="0 0 70 40" fill="none" stroke="#1d1b20" stroke-width="3" stroke-linecap="round"><path d="M4 22c6-14 12 14 18 0s12 14 18 0 12 14 18 0"/></svg>`];
const NOTE={10:['cozy season','slow days','more soon'],11:['december dump','slow days','more soon']};
let CALP=null;function calPool(){if(CALP)return CALP;
 const rnd=(()=>{let x=20261116;return()=>(x=(x*1103515245+12345)%2147483648)/2147483648})();
 const own={10:{},11:{}},used=new Set();
 ALLPH.filter(i=>!i.v&&/^2026-1[12]-/.test(i.d)).forEach(i=>{const m=+i.d.slice(5,7)-1,d=+i.d.slice(8,10);if(!own[m][d]){own[m][d]=i;used.add(i.id)}});
 const rest=ALLPH.filter(i=>!used.has(i.id));for(let i=rest.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[rest[i],rest[j]]=[rest[j],rest[i]]}
 const img=rest.filter(i=>!i.v),vid=rest.filter(i=>i.v);
 /* each month: 4 videos spread through 26 pictures, then two polaroids; nothing is used twice */
 const take=(m,o)=>{const a=img.slice(o,o+26),v=vid.slice(m===10?0:4,m===10?4:8);v.forEach((x,i)=>a.splice(3+i*7,0,x));return a};
 CALP={own,fill:{10:take(10,0),11:take(11,26)},pol:{10:[img[52].id,img[53].id],11:[img[54].id,img[55].id]}};return CALP}
function renderCalendar(){const {y,m}=S.cal;if(!(y===2026&&(m===10||m===11)&&ALLPH.length))return renderCalendarOld();
 const days=new Date(y,m+1,0).getDate(),first=new Date(y,m,1).getDay(),off=m===11?30:0,STK=Object.values(RECAP||{}).flat().filter(r=>r[1]==='cut').map(r=>r[0]);
 const blank=d=>(d*7+off)%9<2||(d+off)%11===0;let n=0,cells='';
 /* (v166) every photo day gets its own picture: the month's own photos on the day they were taken, the rest from the whole
    camera roll (other months and trips), shuffled once so November and December never share a picture; a few days are short
    silent video loops */
 const P=calPool(),own=P.own[m]||{},fill=P.fill[m]||[];let k=0;
 const cell=(it,d)=>it.v?`<div class="sb-d ph vd"><video muted loop playsinline preload="none" poster="assets/places/t/${it.id}.webp" data-src="assets/places/v/${it.id}.mp4"></video><b>${d}</b></div>`:`<div class="sb-d ph"><img loading="lazy" src="assets/places/t/${it.id}.webp" alt=""><b>${d}</b></div>`;
 for(let i=0;i<first;i++)cells+='<div class="sb-d out"></div>';
 for(let d=1;d<=days;d++){if(blank(d)){const st=STK[(n+(m===11?5:0))%Math.max(1,STK.length)],dz=DOOD[(d+off)%DOOD.length];
   cells+=`<div class="sb-d"><b>${d}</b>${n%2===0&&st?`<img class="sb-stk" src="assets/places/s/${st}.webp" alt="" style="--r:${((d*23)%17-8)}deg">`:`<i class="sb-dz" style="--r:${((d*13)%21-10)}deg">${dz}</i>`}</div>`;n++}
  else{const it=own[d]||fill[k++%Math.max(1,fill.length)];if(it)cells+=cell(it,d)}}
 const tail=(7-((first+days)%7))%7;for(let i=0;i<tail;i++)cells+='<div class="sb-d out"></div>';
 const pol=P.pol[m][0],pol2=P.pol[m][1],nt=NOTE[m];
 body.innerHTML=`<div class="nb-hd"><div><h2>Photo calendar</h2><p>A little scrapbook of my months.</p></div></div>
 <div class="sb"><div class="sb-paper"><i class="sb-clip"></i>
  <div class="sb-hd"><button data-cal="-1" aria-label="Previous month" ${m===10?'disabled':''}>‹</button><span class="sb-n">${pad(m+1)}</span><span class="sb-sp"></span><span class="sb-m">${MONTHS[m].toLowerCase()}</span><button data-cal="1" aria-label="Next month" ${m===11?'disabled':''}>›</button></div>
  <div class="sb-wd">${WD.map(w=>`<span>${w.slice(0,3).toLowerCase()}</span>`).join('')}</div>
  <div class="sb-grid">${cells}</div>
  <span class="sb-hw sb-hw1">${nt[0]}</span>
 </div>
 <figure class="sb-pol"><i class="sb-pc"></i><img src="assets/places/t/${pol}.webp" alt=""><figcaption>lately</figcaption></figure>
 <figure class="sb-pol sb-pol2"><img src="assets/places/t/${pol2}.webp" alt=""></figure>
 <div class="sb-note">${nt[1]}<br><small>${nt[2]}</small></div></div>`;calVids()}
/* (v166) calendar videos load and play only while they are on screen */
function calVids(){const vs=document.querySelectorAll('#nb .sb-d.vd video');if(!vs.length)return;const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){if(!v.src)v.src=v.dataset.src;v.play().catch(()=>{})}else v.pause()}),{threshold:.2});vs.forEach(v=>io.observe(v))}
function renderCalendarOld(OVR){const {y,m}=S.cal,first=new Date(y,m,1).getDay(),days=new Date(y,m+1,0).getDate();const map=OVR||dayPhotos();
 const keys=Object.keys(map).filter(k=>k.startsWith(`${y}-${pad(m+1)}`)).sort();const feat=keys.length?map[keys[keys.length-1]]:null;
 const nm=(m+1)%12,ny=m===11?y+1:y,nf=new Date(ny,nm,1).getDay(),nd=new Date(ny,nm+1,0).getDate();let mini='<tr>'+['S','M','T','W','T','F','S'].map(c=>`<td>${c}</td>`).join('')+'</tr><tr>';for(let i=0;i<nf;i++)mini+='<td></td>';for(let d=1;d<=nd;d++){mini+=`<td>${d}</td>`;if((nf+d)%7===0)mini+='</tr><tr>'}mini+='</tr>';
 let cells='';for(let i=0;i<first;i++)cells+='<div class="cal-d out"></div>';
 for(let d=1;d<=days;d++){const k=`${y}-${pad(m+1)}-${pad(d)}`,p=map[k];cells+=p?`<div class="cal-d has" data-day="${k}"${p.entry?` data-entry="${esc(p.entry)}"`:''} title="${esc(p.cap)}"><img loading="lazy" src="${esc(p.src)}" alt=""><b>${d}</b>${p.cap?`<span class="cap">${esc(p.cap)}</span>`:''}</div>`:`<div class="cal-d${S.owner?' add':''}" ${S.owner?`data-addday="${k}"`:''}><b>${d}</b></div>`}
 const tail=(7-((first+days)%7))%7;for(let i=0;i<tail;i++)cells+='<div class="cal-d out"></div>';
 body.innerHTML=`<div class="nb-hd"><div><h2>Photo calendar</h2><p>One picture a day. Tap a photo to open that day's journal page.</p></div></div>
 <div class="cal"><div class="cal-side"><div class="cal-big">${pad(m+1)}</div>${feat?`<div class="feat"><img src="${esc(feat.src)}" alt=""><span>${esc(feat.cap)}</span></div>`:''}<div class="mini"><b>${pad(nm+1)}</b><table>${mini}</table></div></div>
 <div><div class="cal-hd"><button data-cal="-1" aria-label="Previous month">‹</button><span class="sp"></span><span>${MONTHS[m]}</span><span>${y}</span><button data-cal="1" aria-label="Next month">›</button></div>
 <div class="cal-wd">${WD.map(w=>`<span>${w}</span>`).join('')}</div><div class="cal-grid">${cells}</div></div></div>
 ${S.owner?'<p class="nb-note">Tap an empty day to add a photo to it.</p>':''}`}
/* ---------- bucket list ---------- */
/* (v154) Unnati's bucket list, from her notebooks, rewritten in a professional voice: what she wants to explore in
   2027, goals grouped by theme, and places she wants to see. No items are marked done; personal and childish
   items were removed and two-in-one items split. */
const BUCKET={
 explore:{h:'2027: what I want to explore',items:[['Hindu mythology','Its stories, symbols and the systems behind them'],['Art and painting','Back to the canvas, on a regular practice'],['World building','Read three books on the craft, and design one world of my own every week'],['Film','Study one director every week'],['A learning app','Build a tool that keeps track of everything I learn, so I revise, practise and retain it'],['Daily writing','Write every single day'],['Jewellery making',''],['Comics',''],['Fashion design',''],['Music','Make my own'],['Game design','Make a game from start to finish'],['Short films','Make at least five'],['Folklore',''],['3D','Modelling, lighting and rendering']]},
 doing:{h:'Goals',groups:[
  ['Create','#e8574a',['Write and direct my own short films','Finish the scripts I have started','Compose music','Act in a film','Create an animated short with original characters','Design games in 3D, 2D and pixel art','Work in creative direction','Make visual art in TouchDesigner','Learn animation','Grow as a 3D artist','Write and publish a book','Launch my Substack','Make video essays','Show my paintings in an exhibition','Paint a large mural','Shoot a fashion editorial series','Learn garment construction and launch my own clothing line','Learn jewellery making','Learn tattoo art','Build creative projects that help people','Compile a family recipe book']],
  ['Learn','#3a6fd6',['Finance and investing','World history','Psychology','Electronics','Visit Cambridge, Oxford and Harvard']],
  ['Adventure','#2f8a57',['Scuba dive with sharks','Explore a shipwreck','Skydive','Bungee jump','Try flyboarding','Run a marathon','Camp under the stars','Zip line','See the northern lights','Go dog sledding','Ride in a hot air balloon','Experience zero gravity','Trek to Everest Base Camp','Fly over a volcano by helicopter','Walk behind a waterfall','Go deep sea fishing','Ride a horse along the ocean','Build an igloo','Hold a venomous snake, with a trained handler','Visit a big cat sanctuary','Swim with dolphins','Watch sea turtles hatch','Feed a giraffe']],
  ['Experience','#d07a12',['Travel the world','Watch a meteor shower','Spend a day in a treehouse','Stomp grapes at a vineyard','Stay in an overwater villa','Pick lavender in Provence','Attend Tomorrowland','Visit Disneyland','Attend a masquerade ball','Release a lantern at Yi Peng in Thailand','Visit Santa Claus Village in Lapland','Attend Comic-Con in costume','Watch a FIFA World Cup match in person','Tour a chocolate factory','Attend Oktoberfest','Hear Oprah Winfrey speak live','Celebrate Janmashtami in Mathura','Hear folk music in Rajasthan','Organise a school and college reunion','Build a canopy reading nook']],
  ['Give back','#7a3fb5',['Volunteer with an NGO','Donate blood','Donate books and toys','Fund the education of at least five children']]]},
 places:{h:'Places I want to see',items:[['Sea of Stars','Maldives'],['Salar de Uyuni','Bolivia'],['Tunnel of Love','Ukraine'],['Deadvlei','Namibia'],['Wisteria tunnel','Japan'],['Eben ice caves','USA'],['Glacier ice caves','Iceland'],['Black Forest','Germany'],['Laguna Salada de Torrevieja','Spain'],['Dragon trees of Socotra','Yemen'],['Glowworm caves','New Zealand'],['Blue Lagoon','Iceland'],['Marble caves','Chile'],['Seven Coloured Earth of Chamarel','Mauritius'],["Fingal's Cave",'Scotland'],['Arashiyama bamboo grove','Japan'],['Kelimutu volcano','Indonesia'],['Trollstigen','Norway'],['Pamukkale','Turkey'],['Great Blue Hole','Belize'],['Huacachina oasis','Peru'],['Kjeragbolten','Norway'],['Petra','Jordan'],["Giant's Causeway",'Northern Ireland'],['Château de Chillon','Switzerland'],['Danxia landform','China'],['Strokkur geyser','Iceland'],['Door to Hell','Turkmenistan'],['Moravian rolling hills','Czech Republic'],['Stone Forest','China'],['Swing at the End of the World','Ecuador'],['The Dead Sea','Jordan'],['Stonehenge','England'],['Santorini','Greece'],['Victoria Falls','Zambia'],['Grand Canyon','Arizona'],['Grand Prismatic Spring','Wyoming'],['Northern lights','Alaska'],['Zhangjiajie forest','China'],['Cappadocia','Turkey'],['Leshan Giant Buddha','China'],['Trolltunga','Norway'],['Antelope Canyon','Arizona'],['Bigăr waterfall','Romania'],['Abraham Lake','Canada'],['Glendurgan Garden','England'],['Lake Baikal','Russia'],['Hitachi Seaside Park','Japan'],['Cave of the Crystals','Mexico'],['Caño Cristales','Colombia'],['Horseshoe Bend','Arizona'],['Lavender fields','France'],['Ik Kil cenote','Mexico'],['Tierra del Fuego','Argentina'],['Mount Roraima','Venezuela'],['Meteora','Greece'],['Champagne Pool','New Zealand'],['Chittorgarh Fort','India'],['Aït Benhaddou','Morocco'],['Angkor Wat','Cambodia'],['Preikestolen','Norway'],['Machu Picchu','Peru'],['The Louvre','France'],['New Orleans','Louisiana'],['Fairy Pools','Scotland'],['Bhangarh Fort','India'],['Keukenhof','Netherlands'],['Venice','Italy'],['Amsterdam','Netherlands'],['Sydney','Australia'],['Toronto','Canada'],['Rio de Janeiro','Brazil'],['Beijing','China'],['Dubai','UAE'],['Hong Kong','China'],['The pyramids of Giza','Egypt'],['Pisa','Italy'],['Papua New Guinea','']]}};
/* (v156) goals Unnati has done (ticked on the list) */
const BK_DONE=new Set(['Write and direct my own short films','Act in a film','Learn tattoo art','Psychology','Zip line','See the northern lights','Volunteer with an NGO','Donate books and toys']);
function renderBucket(){const L=[...S.data.bucket].sort((a,b)=>(a.at||0)-(b.at||0)),B=BUCKET,tab=S.bk||'explore';
 const nG=B.doing.groups.reduce((a,g)=>a+g[2].length,0),PC=['#e8574a','#3a6fd6','#2f8a57','#d07a12','#7a3fb5','#1d1b20'];
 body.innerHTML=`<div class="nb-hd"><div><h2>Bucket list</h2><p>Things I want to learn, make, do and see.</p></div>${S.owner?'<button class="nb-btn" data-newb>+ Add</button>':''}</div>
 <div class="bk-tabs">${[['explore','2027'],['doing',`Goals · ${BK_DONE.size}/${nG} done`],['places',`Places · ${B.places.items.length}`]].map(([k,l])=>`<button data-bk="${k}" class="${k===tab?'on':''}">${l}</button>`).join('')}</div>
 <div class="bl2 bl2-${tab}">${tab==='explore'?`<h3>${B.explore.h}</h3><ul class="cl" style="--c:#e8574a">${B.explore.items.map(([t,d],i)=>`<li><i></i><span class="n">${String(i+1).padStart(2,'0')}</span><span class="tx"><b>${esc(t)}</b>${d?`<small>${esc(d)}</small>`:''}</span></li>`).join('')}</ul>`
  :tab==='places'?`<h3>${B.places.h}</h3><div class="bl2-pc">${B.places.items.map(([p,c],i)=>`<div class="pc" style="--c:${PC[i%PC.length]};--r:${((i*37)%7-3)*.6}deg"><i></i><b>${esc(p)}</b>${c?`<small>${esc(c)}</small>`:''}</div>`).join('')}</div>`
  :`<h3>${B.doing.h}</h3>${(()=>{let n=0;return B.doing.groups.map(([g,c,xs])=>`<section class="clg" style="--c:${c}"><h4>${esc(g)} <em>${xs.filter(t=>BK_DONE.has(t)).length?xs.filter(t=>BK_DONE.has(t)).length+'/':''}${xs.length}</em></h4><ul class="cl cl2">${xs.map(t=>`<li class="${BK_DONE.has(t)?'done':''}"><i></i><span class="n">${String(++n).padStart(2,'0')}</span><span class="tx"><b>${esc(t)}</b></span></li>`).join('')}</ul></section>`).join('')})()}`}
  ${L.length&&tab==='doing'?`<section class="bl2-add"><h4>Added lately</h4>${L.map(b=>`<div class="bk-it${b.done?' done':''}"><span class="box" ${S.owner?`data-tog="${esc(b.id)}" role="checkbox" aria-checked="${!!b.done}" tabindex="0"`:''}></span><span class="t">${esc(b.t)}</span>${S.owner?`<button class="x" data-del="bucket/${esc(b.id)}">remove</button>`:''}</div>`).join('')}</section>`:''}</div>`}
/* ---------- trips ---------- */
const xy=(lat,lng)=>[(Number(lng)+180)/360*100,(90-Number(lat))/180*100];
/* (v137) Trips is the Places I've been page, inside the notebook */
function renderTrips(){body.innerHTML=`<iframe class="nb-trips" src="places.html?embed=1" title="Trips I've taken" loading="lazy"></iframe>`}
function renderTripsOld(){const T=[...S.data.trips].sort((a,b)=>String(a.when||'').localeCompare(String(b.when||'')));
 body.innerHTML=`<div class="nb-hd"><div><h2>Trips I've taken</h2><p>${T.length} place${T.length===1?'':'s'} so far. Tap a pin to see where.</p></div>${S.owner?'<button class="nb-btn" data-newt>+ Add a trip</button>':''}</div>
 <a class="nb-places" href="places.html">See every place I've been, with all the photos and videos →</a><div class="trips"><div class="map${S.pick?' pick':''}" id="map"><img src="assets/notebook/world.svg" alt="World map">${T.map(t=>{const [x,y]=xy(t.lat,t.lng);return `<span class="pin" style="left:${x}%;top:${y}%" data-pin="${esc(t.id)}" title="${esc(t.place)}"></span>`}).join('')}${S.pick&&S.pick.lat!=null?`<span class="pin temp" style="left:${xy(S.pick.lat,S.pick.lng)[0]}%;top:${xy(S.pick.lat,S.pick.lng)[1]}%"></span>`:''}<span class="pin-lbl" id="pinLbl" hidden></span></div>
 <div class="tlist"><h4>The list</h4>${T.length?T.map(t=>`<div class="trip" data-pin="${esc(t.id)}">${S.owner?`<button class="x" data-del="trips/${esc(t.id)}">remove</button>`:''}<b>${esc(t.place)}</b><small>${esc(t.when||'')}</small>${t.note?`<p>${esc(t.note)}</p>`:''}</div>`).join(''):`<p style="font:400 22px/1.3 Caveat,cursive;color:#7a6d5c">${S.owner?'Add your first trip, then click the map to drop its pin.':'Pins coming soon ✿'}</p>`}</div></div>`}
/* ---------- render + data ---------- */
function render(){if(!root.classList.contains('open'))return;root.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab===S.tab));root.querySelector('.nb-own').hidden=!S.owner;
 ({journal:renderJournal,calendar:renderCalendar,bucket:renderBucket,trips:renderTrips})[S.tab]()}
async function loadStatic(){try{const r=await fetch('assets/notebook/notebook.json',{cache:'no-cache'});if(!r.ok)return;const j=await r.json();['journal','bucket','trips','days'].forEach(k=>{if(Array.isArray(j[k])&&!S.db)S.data[k]=j[k]});render()}catch(e){}}
loadStatic();
(async()=>{try{const c=window.claude;if(!c||!c.use)return;const [db,u]=await Promise.all([c.use('db'),c.use('user')]);if(!db)return;S.db=db;S.owner=!!(u&&await u.isOwner());if(S.owner){try{S.assets=await c.use('assets')}catch(e){}}
 ['journal','bucket','trips','days'].forEach(col=>db.collection(col).onSnapshot(q=>{S.data[col]=q.docs.map(d=>({id:d.id,...d.data()}));render()},()=>{}));render()}catch(e){}})();
const newId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
async function save(path,obj){if(!S.db)throw new Error('Saving works on the Claude version of this site.');await S.db.doc(path).set(obj)}
async function upload(files){const out=[];for(const f of files){if(!S.assets)throw new Error('Photo upload is not available here.');const a=await S.assets.upload(f);out.push({id:a.id,url:a.url||('/_blob/'+a.id)})}return out}
function form(title,fields,onSubmit){const w=document.createElement('div');w.className='nb-form';w.innerHTML=`<form><h4>${esc(title)}</h4>${fields}<p class="err" hidden></p><div class="row"><button type="button" class="nb-btn ghost" data-x style="color:#2a2522;background:#eee3cf">Cancel</button><button class="nb-btn" type="submit">Save</button></div></form>`;
 document.body.appendChild(w);const f=w.querySelector('form');w.querySelector('[data-x]').onclick=()=>w.remove();w.addEventListener('click',e=>{if(e.target===w)w.remove()});
 f.addEventListener('submit',async e=>{e.preventDefault();const btn=f.querySelector('[type=submit]');btn.disabled=true;btn.textContent='Saving…';try{await onSubmit(f);w.remove()}catch(err){const p=f.querySelector('.err');p.hidden=false;p.textContent=err.message||'Could not save.';btn.disabled=false;btn.textContent='Save'}});
 const fi=f.querySelector('input[type=file]');if(fi)fi.addEventListener('change',()=>{const t=f.querySelector('.thumbs');t.innerHTML='';[...fi.files].slice(0,6).forEach(x=>{const i=document.createElement('img');i.src=URL.createObjectURL(x);t.append(i)})});return f}
function entryForm(e){const d=e?e.date:new Date().toISOString().slice(0,10);
 form(e?'Edit entry':'New journal entry',`<label>Date<input type="date" name="date" value="${esc(d)}" required></label><label>Title<input name="title" maxlength="80" value="${esc(e?e.title:'')}" placeholder="A good day"></label><label>What happened<textarea name="text" maxlength="4000" placeholder="Dear diary…">${esc(e?e.text:'')}</textarea></label><label>Photos (up to 3 show on the page)<input type="file" name="ph" accept="image/*" multiple></label><div class="thumbs">${e?pics(e).map(u=>`<img src="${esc(u)}" alt="">`).join(''):''}</div>`,
 async f=>{const ph=[...f.ph.files];let photos=e?(e.photos||[]):[];if(ph.length)photos=[...photos,...await upload(ph)].slice(-6);const id=e?e.id:newId();await save('journal/'+id,{date:f.date.value,title:f.title.value.trim(),text:f.text.value,photos,at:e?e.at||Date.now():Date.now()});
  const idx=entries().findIndex(x=>x.id===id);S.page=idx>=0?idx:S.page})}
/* ---------- events ---------- */
root.addEventListener('click',async e=>{const t=e.target;
 if(t.closest('[data-nb-close]')){close();return}
 const tab=t.closest('[data-tab]');if(tab){S.tab=tab.dataset.tab;S.pick=null;render();return}
 const tr=t.closest('[data-turn]');if(tr){turn(+tr.dataset.turn);return}
 if(S.tab==='journal'&&S.page<=-2&&t.closest('#book .ncover')){turn(1);return}
 if(t.closest('[data-new]')){entryForm(null);return}
 const ed=t.closest('[data-edit]');if(ed){entryForm(S.data.journal.find(x=>x.id===ed.dataset.edit));return}
 const del=t.closest('[data-del]');if(del){if(!S.db)return;if(!del.dataset.armed){del.dataset.armed=1;const o=del.textContent;del.textContent='Sure? tap again';setTimeout(()=>{if(del.isConnected){delete del.dataset.armed;del.textContent=o}},3000);return}try{await S.db.doc(del.dataset.del).delete()}catch(err){}return}
 const cm=t.closest('[data-cal]');if(cm){S.cal={y:2026,m:Math.max(10,Math.min(11,S.cal.m+(+cm.dataset.cal)))};render();return}
 const day=t.closest('.cal-d.has');if(day&&day.dataset.entry){const i=entries().findIndex(x=>x.id===day.dataset.entry);if(i>=0){S.page=i;S.tab='journal';render()}return}
 const ad=t.closest('[data-addday]');if(ad){const k=ad.dataset.addday;form('Photo for '+fmt(k).nice,`<label>Photo<input type="file" name="ph" accept="image/*" required></label><div class="thumbs"></div><label>Caption<input name="cap" maxlength="40"></label>`,async f=>{const p=await upload([...f.ph.files].slice(0,1));await save('days/'+k,{photos:p,caption:f.cap.value.trim(),at:Date.now()})});return}
 if(t.closest('[data-newb]')){form('Add to the bucket list',`<label>Item<input name="t" maxlength="120" required placeholder="See the northern lights"></label>`,async f=>save('bucket/'+newId(),{t:f.t.value.trim(),done:false,at:Date.now()}));return}
 const bkt=t.closest('[data-bk]');if(bkt){S.bk=bkt.dataset.bk;render();return}const tg=t.closest('[data-tog]');if(tg&&S.db){const b=S.data.bucket.find(x=>x.id===tg.dataset.tog);if(b)try{await S.db.doc('bucket/'+b.id).set({t:b.t,at:b.at||Date.now(),done:!b.done})}catch(err){}return}
 if(t.closest('[data-newt]')){S.pick={};render();tripForm();return}
 const map=t.closest('#map');if(map&&S.pick){const r=map.getBoundingClientRect();const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;S.pick.lat=+(90-y*180).toFixed(3);S.pick.lng=+(x*360-180).toFixed(3);const f=document.querySelector('.nb-form form');if(f){f.lat.value=S.pick.lat;f.lng.value=S.pick.lng;f.closest('.nb-form').style.display=''}render();return}
 const pin=t.closest('[data-pin]');if(pin){const tp=S.data.trips.find(x=>x.id===pin.dataset.pin);const l=$('#pinLbl');if(tp&&l){const [x,y]=xy(tp.lat,tp.lng);l.style.left=x+'%';l.style.top=y+'%';l.textContent=tp.place;l.hidden=false}}});
function tripForm(){const f=form('Add a trip',`<label>Place<input name="place" maxlength="60" required placeholder="Kyoto, Japan"></label><label>When<input name="when" maxlength="30" placeholder="Spring 2025"></label><label>A line about it<input name="note" maxlength="140"></label><div style="display:flex;gap:8px"><label style="flex:1">Latitude<input name="lat" type="number" step="any" required></label><label style="flex:1">Longitude<input name="lng" type="number" step="any" required></label></div><button type="button" class="nb-btn ghost" data-mappick style="color:#2a2522;background:#eee3cf">Pick on the map</button>`,
 async f=>{await save('trips/'+newId(),{place:f.place.value.trim(),when:f.when.value.trim(),note:f.note.value.trim(),lat:+f.lat.value,lng:+f.lng.value,at:Date.now()});S.pick=null;render()});
 f.querySelector('[data-mappick]').onclick=()=>{f.closest('.nb-form').style.display='none'};f.closest('.nb-form').querySelector('[data-x]').addEventListener('click',()=>{S.pick=null;render()})}
root.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset&&e.target.dataset.tog)e.target.click()});
addEventListener('keydown',e=>{if(!root.classList.contains('open')||document.querySelector('.nb-form'))return;if(e.key==='Escape')close();if(S.tab==='journal'){if(e.key==='ArrowRight')turn(1);if(e.key==='ArrowLeft')turn(-1)}});
let sx=null;root.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});root.addEventListener('touchend',e=>{if(sx==null||S.tab!=='journal')return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>60)turn(dx<0?1:-1);sx=null},{passive:true});
function open(tab){S.tab=tab||'journal';root.classList.add('open');document.body.classList.add('nb-on');render()}
function close(){root.classList.remove('open');document.body.classList.remove('nb-on')}
window.openNotebook=open;
document.addEventListener('click',e=>{const b=e.target.closest('[data-notebook]');if(b){e.preventDefault();open(b.dataset.notebook)}});
})();
