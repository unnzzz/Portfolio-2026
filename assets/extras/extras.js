/* Room extras: reading list (with Substack), resume from the printer, the film slate you can draw on, and
   current obsessions.
   Author: Unnati Bukhariya · Created: 2026-12-15 · Last updated: 2026-12-15 (v120)
   Change history:
   - 2026-12-15 (v120): Removed the Substack link (it wasn't mine) until the right one is added.
   - 2026-12-15 (v120): Current obsessions now live in a retro handheld you flip through with A/B.
   - 2026-12-15 (v119): Created. Reading list (books read this year + sections to fill in later), Substack link,
                        resume viewer with download, drawable film slate (black marker, kept in this browser only),
                        current obsessions board (placeholders until the list is added). */
(()=>{
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const BOOKS=[['The Vegetarian','Han Kang'],['Dracula','Bram Stoker'],['The Book Thief','Markus Zusak'],['Unlocking the Moon',''],['Mahabharata',''],['The God of Small Things','Arundhati Roy'],['Fahrenheit 451','Ray Bradbury'],['The Secret History','Donna Tartt'],['Kitchen Confidential','Anthony Bourdain']];
const SUBSTACK=null;/* (v120) the earlier link wasn't Unnati's; add hers here as {name,url,blurb} */
const OBS=[['Watching','✦'],['Listening to','♫'],['Reading','❦'],['Eating','✿'],['Making','✎'],['Wearing','☾']];
window.UBX_BOOKS=BOOKS;
const ov=document.createElement('div');ov.id='ubx';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');document.body.appendChild(ov);
let mode='';
function open(kind){mode=kind;ov.className='on k-'+kind;ov.innerHTML=`<div class="ubx-in"><button class="ubx-x" data-x aria-label="Close">← Back to the room</button>${VIEWS[kind]()}</div>`;document.documentElement.classList.add('ubx-open');AFTER[kind]&&AFTER[kind]();ov.querySelector('[data-x]').focus({preventScroll:true})}
function close(){ov.className='';ov.innerHTML='';mode='';document.documentElement.classList.remove('ubx-open')}
ov.addEventListener('click',e=>{if(e.target.closest('[data-x]'))close();const t=e.target.closest('[data-rtab]');if(t){ov.querySelectorAll('[data-rtab]').forEach(b=>b.classList.toggle('on',b===t));ov.querySelectorAll('.rl-pane').forEach(p=>p.hidden=p.dataset.pane!==t.dataset.rtab)}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&mode)close()});
const VIEWS={
 reading:()=>`<div class="ubx-hd"><p class="ubx-k">The bookshelf</p><h2>My reading list</h2><p class="ubx-sub">Books I read this year, plus essays, articles and poetry I keep coming back to.</p></div>
  <div class="rl-tabs">${[['books','Read this year'],['essays','Essays'],['articles','Articles'],['poetry','Poetry'],['more','Other books']].map(([k,l],i)=>`<button data-rtab="${k}" class="${i?'':'on'}">${l}</button>`).join('')}</div>
  <div class="rl-pane" data-pane="books"><div class="rl-spines">${BOOKS.map(([t,a],i)=>`<div class="rl-book c${i%6}"><b>${esc(t)}</b>${a?`<small>${esc(a)}</small>`:''}</div>`).join('')}</div></div>
  ${['essays','articles','poetry','more'].map(k=>`<div class="rl-pane" data-pane="${k}" hidden><div class="rl-empty">This list is coming soon ✿</div></div>`).join('')}
  ${SUBSTACK?`<a class="rl-sub" href="${SUBSTACK.url}" target="_blank" rel="noopener"><span class="rl-sub-k">Substack</span><b>${esc(SUBSTACK.name)}</b><span>${esc(SUBSTACK.blurb)}</span><i>Read on Substack ↗</i></a>`:''}`,
 resume:()=>`<div class="ubx-hd"><p class="ubx-k">Fresh off the printer</p><h2>My resume</h2></div><div class="rs-paper"><img src="assets/resume/page-1.webp" alt="Unnati Bukhariya's resume"></div><div class="rs-act"><a class="ubx-btn" href="assets/resume/Unnati_Bukhariya_Resume.pdf" download>Download PDF</a><a class="ubx-btn ghost" href="assets/resume/Unnati_Bukhariya_Resume.pdf" target="_blank" rel="noopener">Open in a new tab ↗</a></div>`,
 slate:()=>`<div class="ubx-hd"><p class="ubx-k">Films and stage</p><h2>Sign the slate</h2><p class="ubx-sub">Grab the black marker and leave a note, a doodle or your name. It stays on this browser.</p></div>
  <div class="sl-board"><div class="sl-clap"><i></i></div><div class="sl-face"><div class="sl-row"><span>PROD.</span><b>unnati’s room</b></div><div class="sl-row three"><span>SCENE<b>01</b></span><span>TAKE<b id="slTake">1</b></span><span>ROLL<b>A</b></span></div><div class="sl-row"><span>DIRECTOR</span><b>Unnati Bukhariya</b></div><canvas id="slCanvas" width="1200" height="520" aria-label="Drawing area"></canvas></div></div>
  <div class="rs-act"><button class="ubx-btn" id="slClear">Wipe it clean</button><button class="ubx-btn ghost" id="slSave">Save as image</button></div>`,
 obsessions:()=>`<div class="ubx-hd"><p class="ubx-k">Right now</p><h2>Current obsessions</h2><p class="ubx-sub">Use the arrows or A / B to flip through what I can’t stop thinking about.</p></div>
  <div class="gbx"><div class="gbx-screen"><div class="gbx-lcd" id="gbLcd"></div><span class="gbx-bat">● BATTERY</span></div><div class="gbx-brand">unnati<i>BOY</i></div>
  <div class="gbx-ctl"><div class="gbx-pad"><button data-gb="-1" aria-label="Previous">◀</button><button data-gb="1" aria-label="Next">▶</button></div><div class="gbx-ab"><button data-gb="-1" aria-label="B, previous">B</button><button data-gb="1" aria-label="A, next">A</button></div></div>
  <div class="gbx-ss"><span>SELECT</span><span>START</span></div></div>`
};
const AFTER={obsessions(){let k=0;const L=document.getElementById('gbLcd');const show=()=>{const [t,g]=OBS[k];L.innerHTML=`<div class="gbx-top">NOW OBSESSED ${k+1}/${OBS.length}</div><div class="gbx-ic">${g}</div><div class="gbx-t">${esc(t.toUpperCase())}</div><div class="gbx-s">coming soon</div><div class="gbx-dots">${OBS.map((_,i)=>i===k?'■':'□').join(' ')}</div>`};show();
 ov.querySelectorAll('[data-gb]').forEach(b=>b.onclick=()=>{k=(k+(+b.dataset.gb)+OBS.length)%OBS.length;show()});
 ov.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='a'){k=(k+1)%OBS.length;show()}if(e.key==='ArrowLeft'||e.key==='b'){k=(k-1+OBS.length)%OBS.length;show()}}},
 slate(){const c=document.getElementById('slCanvas'),x=c.getContext('2d');let draw=false,last=null,take=1;
 try{const d=localStorage.getItem('ubxSlate');if(d){const im=new Image();im.onload=()=>x.drawImage(im,0,0);im.src=d}}catch(e){}
 const pos=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
 x.lineCap='round';x.lineJoin='round';x.strokeStyle='#121014';x.lineWidth=7;
 const save=()=>{try{localStorage.setItem('ubxSlate',c.toDataURL('image/png'))}catch(e){};window.UBX_slateDrawn&&window.UBX_slateDrawn(c)};
 c.addEventListener('pointerdown',e=>{draw=true;last=pos(e);c.setPointerCapture(e.pointerId);x.beginPath();x.arc(last[0],last[1],3.5,0,7);x.fillStyle='#121014';x.fill()});
 c.addEventListener('pointermove',e=>{if(!draw)return;const p=pos(e);x.beginPath();x.moveTo(...last);x.lineTo(...p);x.stroke();last=p});
 const up=()=>{if(draw){draw=false;save()}};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
 document.getElementById('slClear').onclick=()=>{x.clearRect(0,0,c.width,c.height);take++;document.getElementById('slTake').textContent=take;save()};
 document.getElementById('slSave').onclick=()=>{const a=document.createElement('a');a.href=c.toDataURL('image/png');a.download='slate.png';a.click()}}};
window.UBX={open,close};
document.addEventListener('click',e=>{const b=e.target.closest('[data-ubx]');if(b){e.preventDefault();open(b.dataset.ubx)}});
})();
