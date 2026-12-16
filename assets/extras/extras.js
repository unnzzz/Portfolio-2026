/* Room extras: reading list (with Substack), resume from the printer, the film slate you can draw on, and
   current obsessions.
   Author: Unnati Bukhariya · Created: 2026-12-15 · Last updated: 2026-12-16 (v140)
   Change history:
   - 2026-12-16 (v140): Hobbies board uses the real photos as white-bordered snapshots instead of cut-out stickers.
   - 2026-12-16 (v136): Hobbies board: her eleven hobbies, each with photo stickers cut from her camera roll.
   - 2026-12-15 (v133): Unnati gets an email when someone pins a doodle or signs the slate.
   - 2026-12-15 (v130): The obsessions list sits beside the gameboy on wide screens.
   - 2026-12-15 (v128): The gameboy is pink, the runner is a girl, and the obsessions are real topics, each with why
                        and a fun fact you unlock by catching its icon.
   - 2026-12-15 (v124): Pinning a doodle also refreshes the whiteboard on the bedroom wall.
   - 2026-12-15 (v123): Current obsessions is now a little pixel runner on the gameboy: jump the bugs, catch the icons,
                        each one shows an obsession; a short paragraph lists them all. No brand name on the handheld.
   - 2026-12-15 (v122): Signing the slate now saves your signature (with your name) for everyone to see on the live site;
                        new shared whiteboard where visitors leave doodles.
   - 2026-12-15 (v120): Removed the Substack link (it wasn't mine) until the right one is added.
   - 2026-12-15 (v120): Current obsessions now live in a retro handheld you flip through with A/B.
   - 2026-12-15 (v119): Created. Reading list (books read this year + sections to fill in later), Substack link,
                        resume viewer with download, drawable film slate (black marker, kept in this browser only),
                        current obsessions board (placeholders until the list is added). */
(()=>{
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const BOOKS=[['The Vegetarian','Han Kang'],['Dracula','Bram Stoker'],['The Book Thief','Markus Zusak'],['Unlocking the Moon',''],['Mahabharata',''],['The God of Small Things','Arundhati Roy'],['Fahrenheit 451','Ray Bradbury'],['The Secret History','Donna Tartt'],['Kitchen Confidential','Anthony Bourdain']];
const SUBSTACK=null;/* (v120) the earlier link wasn't Unnati's; add hers here as {name,url,blurb} */
/* (v128) Unnati's current obsessions: [topic, why I'm into it, a fun fact, icon used in the game] */
/* (v136) hobbies board: [file key, title, line, number of photo stickers] */
const HOBS=[['film','Filmmaking','Short films, from the slate to the edit.',3],['tattoo','Tattooing','Designing ink.',0],['paint','Painting','Florals, portraits, whole skies.',4],['sketch','Sketching','Pencil, faces, anatomy.',2],['cook','Cooking','Feeding everyone I love.',3],['apps','Making cool apps','Ideas I can\'t stop building.',1],['cats','Creative cat games','Games starring my two cats.',2],['write','Writing','Journals, scripts and plays.',1],['read','Reading','Whatever is on my shelf right now.',2],['rabbit','Going down rabbit holes','One question, six hours later.',2],['board','Winning board games','Catan especially.',2]];
const HOBSVG={tattoo:'<svg viewBox="0 0 200 160" class="hb-svg"><g fill="none" stroke="#141418" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M40 120c30-60 90-70 120-40"/><path d="M100 40l8 16 18 3-13 12 3 18-16-9-16 9 3-18-13-12 18-3z" fill="#ff9ec7"/><path d="M150 30l-40 40"/><rect x="146" y="14" width="14" height="30" rx="4" transform="rotate(45 153 29)" fill="#ffd84d"/><path d="M30 60c10-10 20 0 10 10s-20 0-10-10z" fill="#8fb4ec"/><path d="M60 130h80"/></g></svg>'};
const OBS=[
 ['Linguistics','I fell for it watching Arrival, and I\'ve been reading up on it ever since.','Some languages have no words for left and right. Speakers of Guugu Yimithirr in Australia say things like "the cup is north of the plate", so they always know which way they\'re facing.','talk'],
 ['Film shots and editing','I\'m learning to color grade in DaVinci Resolve.','Resolve began life as a high-end color grading system before Blackmagic Design bought it and gave a free version to everyone. And the Kuleshov effect shows the same face reads as hungry, sad or in love depending on the shot cut next to it.','film'],
 ['How people learn','Some people think in pictures and some don\'t, and I\'m researching what learning apps I could build around that.','Around 1 in 50 people have aphantasia: they can\'t picture images in their mind at all. And teaching to a "learning style" doesn\'t help, but pairing words with pictures helps almost everyone.','bulb'],
 ['Indian mythology','Gods, epics and the stories tucked inside them.','The Mahabharata is often called the longest poem ever written, roughly ten times the length of the Iliad and the Odyssey combined.','lotus'],
 ['Folklore','Old stories that keep turning up in new places.','Folklorists have catalogued over 2,000 tale types. Cinderella is one of them, and one of the oldest written versions, Ye Xian, comes from 9th-century China.','book'],
 ['Symbolic systems','How minds and machines use symbols to think and talk.','It\'s a whole field: Stanford\'s Symbolic Systems program mixes computer science, linguistics, philosophy and psychology, and its graduates include Reid Hoffman and Marissa Mayer.','sym'],
 ['World building','Studying how it\'s done by reading the Dune books.','Frank Herbert got the idea for Dune while researching a government project to stop sand dunes from moving near Florence, Oregon. Around twenty publishers turned the book down before a publisher of car repair manuals took it.','dune']];
const OBS_PARA='Right now I\'m deep in linguistics (blame Arrival), film shots and editing while I learn to color grade in DaVinci Resolve, how different people learn and think, Indian mythology, folklore, symbolic systems, and world building, which I\'m studying by reading Dune.';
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
 slate:()=>`<div class="ubx-hd"><p class="ubx-k">Films and stage</p><h2>Sign the slate</h2><p class="ubx-sub">Grab the black marker and leave a note, a doodle or your name, then sign it so it joins the wall below.</p></div>
  <div class="sl-board"><div class="sl-clap"><i></i></div><div class="sl-face"><div class="sl-row"><span>PROD.</span><b>unnati’s room</b></div><div class="sl-row three"><span>SCENE<b>01</b></span><span>TAKE<b id="slTake">1</b></span><span>ROLL<b>A</b></span></div><div class="sl-row"><span>DIRECTOR</span><b>Unnati Bukhariya</b></div><canvas id="slCanvas" width="1200" height="520" aria-label="Drawing area"></canvas></div></div>
  <div class="rs-act sl-sign"><input id="slName" maxlength="60" placeholder="Your name" aria-label="Your name"><button class="ubx-btn" id="slSend">Sign the slate</button><button class="ubx-btn ghost" id="slClear">Wipe it clean</button></div><p class="lv-note" id="slNote" aria-live="polite"></p>
  <h3 class="lv-h">Signed by</h3><div class="lv-wall" id="slWall"><p class="lv-empty">Be the first to sign.</p></div>`,
 whiteboard:()=>`<div class="ubx-hd"><p class="ubx-k">Leave your mark</p><h2>The whiteboard</h2><p class="ubx-sub">Draw anything you like, add your name and pin it. Everyone who visits can see the pinned doodles.</p></div>
  <div class="wb"><div class="wb-tools" role="toolbar" aria-label="Pens">${['#141418','#e0342b','#1f5cff','#1a9a52','#f2a20c','#c043c9'].map((c,i)=>`<button class="wb-c${i?'':' on'}" data-wbc="${c}" style="--c:${c}" aria-label="Pen ${i+1}"></button>`).join('')}<span class="wb-sep"></span>${[4,9,18].map((w,i)=>`<button class="wb-w${i?'':' on'}" data-wbw="${w}" aria-label="Size ${w}"><i style="width:${w}px;height:${w}px"></i></button>`).join('')}<span class="wb-sep"></span><button class="wb-e" data-wbe aria-label="Eraser">Eraser</button><button class="wb-e" data-wbundo>Undo</button><button class="wb-e" data-wbclr>Clear</button></div>
  <canvas id="wbCanvas" width="1400" height="800" aria-label="Whiteboard drawing area"></canvas></div>
  <div class="rs-act sl-sign"><input id="wbName" maxlength="60" placeholder="Your name" aria-label="Your name"><button class="ubx-btn" id="wbSend">Pin it to the whiteboard</button></div><p class="lv-note" id="wbNote" aria-live="polite"></p>
  <h3 class="lv-h">Pinned doodles</h3><div class="lv-wall wide" id="wbWall"><p class="lv-empty">No doodles yet. Yours could be first.</p></div>`,
 hobbies:()=>`<div class="ubx-hd"><p class="ubx-k">For fun</p><h2>Things I do when I'm not working</h2><p class="ubx-sub">Straight from my camera roll.</p></div>
  <div class="hb-board">${HOBS.map(([k,t,d,n],i)=>`<article class="hb-c" style="--t:${((i*37)%9-4)*.6}deg;--c:${['#ffd84d','#ff9ec7','#8fb4ec','#b7e4a8','#ffb37a','#d7b8ff'][i%6]}"><h3>${esc(t)}</h3><p>${esc(d)}</p><div class="hb-st">${n?Array.from({length:n},(_,j)=>`<img src="assets/hobbies/${k}-${j}.webp" alt="" style="--r:${((i*17+j*23)%11-5)}deg;--x:${(j-(n-1)/2)*(n>3?36:n>2?48:62)}%;--z:${n-j}" loading="lazy">`).join(''):HOBSVG[k]||''}</div></article>`).join('')}</div>`,
 obsessions:()=>`<div class="ubx-hd"><p class="ubx-k">Right now</p><h2>Current obsessions</h2><p class="ubx-sub">${esc(OBS_PARA)}</p></div>
  <div class="gbx-wrap"><div class="gbx"><div class="gbx-screen"><canvas class="gbx-lcd" id="gbCv" width="160" height="144" aria-label="Pixel runner game: press A or tap to jump and catch the icons"></canvas><span class="gbx-bat">● POWER</span></div>
  <div class="gbx-found" id="gbFound" aria-live="polite">Press A to start. Jump the bugs, catch the icons.</div>
  <div class="gbx-ctl"><div class="gbx-pad"><button data-gb="up" aria-label="Jump">▲</button></div><div class="gbx-ab"><button data-gb="b" aria-label="B, restart">B</button><button data-gb="a" aria-label="A, jump">A</button></div></div>
  <div class="gbx-ss"><span>SELECT</span><span>START</span></div></div>
  <ul class="gbx-list" id="gbList">${OBS.map(([c,w],i)=>`<li data-i="${i}"><b>${esc(c)}</b><span>${esc(w)}</span><em>Catch its icon in the game to unlock a fun fact.</em></li>`).join('')}</ul></div>`
};
const AFTER={obsessions(){
 /* a tiny dino-style runner on a 160x144 green screen */
 const cv=document.getElementById('gbCv'),x=cv.getContext('2d'),F=document.getElementById('gbFound'),LI=[...document.querySelectorAll('#gbList li')];
 const P=['#0f380f','#306230','#8bac0f','#9bbc0f'],W=160,GY=128;
 const spr=(rows,px,py,c,k=2)=>{x.fillStyle=c;px=Math.round(px);py=Math.round(py);rows.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!=='.')x.fillRect(px+i*k,py+j*k,k,k)})};
 /* a girl with long hair, a bow and a skirt */
 const GIRL=[['...####.##','..#######.','.##....##.','.#.#..#.#.','.#..##..#.','.##....##.','##.####.##','#.######.#','..######..','.########.','##########','...#..#...','...#..#...'],['...####.##','..#######.','.##....##.','.#.#..#.#.','.#..##..#.','.##....##.','##.####.##','#.######.#','..######..','.########.','##########','..#....#..','.#......#.']];
 const BUG=['..#..#..','...##...','.######.','########','#.####.#','.######.','.#.##.#.','#......#'];
 const ICON={talk:['.#####.','#.....#','#.#.#.#','#.....#','.####..','..#....','.#.....'],bulb:['..###..','.#...#.','#.....#','#.....#','.#...#.','..###..','..###..'],lotus:['...#...','..#.#..','#.#.#.#','#..#..#','.#.#.#.','..###..','#######'],sym:['#..#..#','.#.#.#.','..###..','#######','..###..','.#.#.#.','#..#..#'],dune:['....##.','...#..#','....##.','.......','..##...','.#..##.','#.....#'],note:['...###','...#.#','...#..','...#..','.###..','####..','.##...'],book:['.#####.','#.....#','#.###.#','#.....#','#.###.#','#.....#','.#####.'],film:['#.#.#.#','#######','#.....#','#.....#','#.....#','#######','#.#.#.#'],pen:['.....##','....###','...###.','..###..','.###...','##.....','#......']};
 const SPRT={};let st='idle',y=0,vy=0,t=0,spd=1.6,obs=[],items=[],score=0,got=new Set(JSON.parse(localStorage.getItem('ub-obs-got')||'[]')),nextO=60,nextI=110,flash=0,raf=0,msg='';
 const mark=()=>LI.forEach((l,i)=>{if(got.has(i)){l.classList.add('on');l.querySelector('em').textContent='Fun fact: '+OBS[i][2]}});mark();
 const reset=()=>{y=0;vy=0;t=0;spd=1.6;obs=[];items=[];score=0;nextO=70;nextI=100;st='run';F.textContent='Go! Jump with A, ▲, space or a tap.'};
 const jump=()=>{if(st!=='run'){reset();return}if(y===0)vy=3.3};
 const draw=()=>{x.fillStyle=P[3];x.fillRect(0,0,W,144);
  x.fillStyle=P[1];x.fillRect(0,GY,W,2);for(let i=0;i<W;i+=11)x.fillRect(((i-(t*spd))%W+W)%W,GY+5+(i%4),3,2);
  spr(GIRL[(st==='run'&&y===0)?((t>>3)&1):0],14,GY-26-y,P[0]);
  obs.forEach(o=>spr(BUG,o.x,GY-16,P[0]));items.forEach(o=>spr(ICON[OBS[o.k][3]],o.x,o.y,P[1]));
  x.fillStyle=P[0];x.font='8px monospace';x.textAlign='right';x.fillText(String(Math.floor(score/4)).padStart(4,'0'),W-4,10);x.textAlign='left';x.fillText(`${got.size}/${OBS.length}`,4,10);
  if(flash>0){x.fillStyle=P[2];x.fillRect(8,24,W-16,26);x.fillStyle=P[0];x.textAlign='center';x.font='bold 9px monospace';x.fillText(msg.toUpperCase(),W/2,40);flash--}
  if(st!=='run'){x.fillStyle=P[2];x.fillRect(20,52,W-40,40);x.fillStyle=P[0];x.textAlign='center';x.font='bold 10px monospace';x.fillText(st==='idle'?'OBSESSION RUN':'GAME OVER',W/2,68);x.font='8px monospace';x.fillText('PRESS A',W/2,82)}};
 let last=performance.now(),acc=0;const tick=()=>{raf=requestAnimationFrame(tick);if(!document.getElementById('gbCv'))return cancelAnimationFrame(raf);
  const now=performance.now();acc=Math.min(acc+now-last,200);last=now;while(acc>=16.7){acc-=16.7;step()}draw()};
 const step=()=>{
  if(st==='run'){t++;score++;spd=1.6+Math.min(1.6,t/900);
   if(y>0||vy>0){y+=vy;vy-=.18;if(y<=0){y=0;vy=0}}
   if(--nextO<=0){obs.push({x:W+4});nextO=80+Math.random()*80}
   if(--nextI<=0){const left=OBS.map((_,i)=>i).filter(i=>!got.has(i)),pool=left.length?left:OBS.map((_,i)=>i);items.push({x:W+4,y:GY-62+Math.random()*20,k:pool[Math.floor(Math.random()*pool.length)]});nextI=140+Math.random()*120}
   obs.forEach(o=>o.x-=spd);items.forEach(o=>o.x-=spd);obs=obs.filter(o=>o.x>-10);
   const top=GY-26-y;for(const o of obs)if(o.x+2<32&&o.x+14>18&&top+24>GY-12){st='over';F.textContent=`Ouch, a bug! Score ${Math.floor(score/4)}. Press A to run again.`}
   items=items.filter(o=>{if(o.x<34&&o.x+14>14&&o.y<top+26&&o.y+14>top){const [c]=OBS[o.k];got.add(o.k);try{localStorage.setItem('ub-obs-got',JSON.stringify([...got]))}catch(e){}mark();msg=c;flash=90;score+=200;F.innerHTML=`<b>${esc(c)}.</b> ${esc(OBS[o.k][2])}`;return false}return o.x>-10})}};
 const key=e=>{if(!document.getElementById('gbCv')){removeEventListener('keydown',key);return}if([' ','ArrowUp','a','A','Enter'].includes(e.key)){e.preventDefault();jump()}if(e.key==='b'||e.key==='B'){st='idle';F.textContent='Press A to start.'}};
 addEventListener('keydown',key);cv.addEventListener('pointerdown',jump);
 ov.querySelectorAll('[data-gb]').forEach(b=>b.onclick=()=>{if(b.dataset.gb==='b'){st='idle';F.textContent='Press A to start.'}else jump()});
 tick()},
 slate(){const c=document.getElementById('slCanvas'),x=c.getContext('2d');let draw=false,last=null,take=1;
 try{const d=localStorage.getItem('ubxSlate');if(d){const im=new Image();im.onload=()=>x.drawImage(im,0,0);im.src=d}}catch(e){}
 const pos=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
 x.lineCap='round';x.lineJoin='round';x.strokeStyle='#121014';x.lineWidth=7;
 const save=()=>{try{localStorage.setItem('ubxSlate',c.toDataURL('image/png'))}catch(e){};window.UBX_slateDrawn&&window.UBX_slateDrawn(c)};
 c.addEventListener('pointerdown',e=>{draw=true;last=pos(e);c.setPointerCapture(e.pointerId);x.beginPath();x.arc(last[0],last[1],3.5,0,7);x.fillStyle='#121014';x.fill()});
 c.addEventListener('pointermove',e=>{if(!draw)return;const p=pos(e);x.beginPath();x.moveTo(...last);x.lineTo(...p);x.stroke();last=p});
 const up=()=>{if(draw){draw=false;save()}};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
 document.getElementById('slClear').onclick=()=>{x.clearRect(0,0,c.width,c.height);take++;document.getElementById('slTake').textContent=take;save()};
 const L=window.UBLIVE,N=document.getElementById('slNote');let dirty=false;c.addEventListener('pointerup',()=>dirty=true);
 wall('slate','slWall');if(!L||!L.on)N.textContent='Signing the slate for everyone works on the live site; here it stays in your browser.';
 document.getElementById('slSend').onclick=async()=>{if(!L||!L.on){N.textContent='Signing works on the live site (unnzzz.github.io). Your drawing is kept in this browser.';return}
  if(!dirty&&!localStorage.getItem('ubxSlate')){N.textContent='Draw or write something first.';return}
  N.textContent='Signing…';try{await L.add('slate',{name:document.getElementById('slName').value.trim(),img:shrink(c,600,'#f7f3ea')});N.textContent='Signed. Thank you!';L.mail('Someone signed your slate',{from:document.getElementById('slName').value.trim()||'a visitor',see_it:'https://unnzzz.github.io/Portfolio-2026/admin.html'}).catch(()=>{});x.clearRect(0,0,c.width,c.height);save();dirty=false;wall('slate','slWall')}catch(e){N.textContent='Could not sign it right now. Try again in a bit.'}}},
 whiteboard(){const c=document.getElementById('wbCanvas'),x=c.getContext('2d');let col='#141418',w=4,er=false,draw=false,last=null;const hist=[];
 const pos=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};x.lineCap='round';x.lineJoin='round';
 const pick=(sel,b)=>{ov.querySelectorAll(sel).forEach(q=>q.classList.toggle('on',q===b))};
 ov.querySelectorAll('[data-wbc]').forEach(b=>b.onclick=()=>{col=b.dataset.wbc;er=false;pick('[data-wbc],[data-wbe]',b)});
 ov.querySelectorAll('[data-wbw]').forEach(b=>b.onclick=()=>{w=+b.dataset.wbw;pick('[data-wbw]',b)});
 ov.querySelector('[data-wbe]').onclick=e=>{er=true;pick('[data-wbc],[data-wbe]',e.currentTarget)};
 ov.querySelector('[data-wbundo]').onclick=()=>{const d=hist.pop();if(d)x.putImageData(d,0,0)};
 ov.querySelector('[data-wbclr]').onclick=()=>{hist.push(x.getImageData(0,0,c.width,c.height));x.clearRect(0,0,c.width,c.height)};
 c.addEventListener('pointerdown',e=>{hist.push(x.getImageData(0,0,c.width,c.height));if(hist.length>30)hist.shift();draw=true;last=pos(e);c.setPointerCapture(e.pointerId);x.globalCompositeOperation=er?'destination-out':'source-over';x.fillStyle=col;x.beginPath();x.arc(last[0],last[1],(er?w*3:w)/2,0,7);x.fill()});
 c.addEventListener('pointermove',e=>{if(!draw)return;const p=pos(e);x.strokeStyle=col;x.lineWidth=er?w*3:w;x.beginPath();x.moveTo(...last);x.lineTo(...p);x.stroke();last=p});
 const up=()=>{draw=false;x.globalCompositeOperation='source-over'};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
 const L=window.UBLIVE,N=document.getElementById('wbNote');wall('doodles','wbWall');if(!L||!L.on)N.textContent='Pinning doodles works on the live site (unnzzz.github.io).';
 document.getElementById('wbSend').onclick=async()=>{if(!L||!L.on){N.textContent='Pinning works on the live site (unnzzz.github.io).';return}if(!hist.length){N.textContent='Draw something first.';return}
  N.textContent='Pinning…';try{await L.add('doodles',{name:document.getElementById('wbName').value.trim(),img:shrink(c,700,'#ffffff')});N.textContent='Pinned! Thank you.';L.mail('New doodle on your whiteboard',{from:document.getElementById('wbName').value.trim()||'a visitor',see_it:'https://unnzzz.github.io/Portfolio-2026/admin.html'}).catch(()=>{});window.UBWB_refresh&&UBWB_refresh();hist.length=0;x.clearRect(0,0,c.width,c.height);wall('doodles','wbWall')}catch(e){N.textContent='Could not pin it right now. Try again in a bit.'}}}};
/* (v122) shared walls for the slate and the whiteboard */
function shrink(c,W,bg){const k=W/c.width,t=document.createElement('canvas');t.width=W;t.height=Math.round(c.height*k);const x=t.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,t.width,t.height);x.drawImage(c,0,0,t.width,t.height);let u=t.toDataURL('image/webp',.8);if(!u.startsWith('data:image/webp'))u=t.toDataURL('image/jpeg',.8);return u}
function wall(table,id){const L=window.UBLIVE,el=document.getElementById(id);if(!L||!L.on||!el)return;
 L.get(table,'select=name,img,at&order=at.desc&limit=48').then(R=>{if(!R.length)return;el.textContent='';R.forEach(r=>{if(!/^data:image\/(webp|jpeg|png);base64,/.test(r.img||''))return;const f=document.createElement('figure');const im=document.createElement('img');im.src=r.img;im.alt=(r.name?r.name+'’s':'A visitor’s')+' drawing';im.loading='lazy';const cap=document.createElement('figcaption');cap.textContent=(r.name||'A visitor')+' · '+new Date(r.at).toLocaleDateString(undefined,{month:'short',day:'numeric'});f.append(im,cap);el.append(f)})}).catch(()=>{})}
window.UBX={open,close};
document.addEventListener('click',e=>{const b=e.target.closest('[data-ubx]');if(b){e.preventDefault();open(b.dataset.ubx)}});
})();
