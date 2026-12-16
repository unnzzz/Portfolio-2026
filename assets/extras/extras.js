/* Room extras: reading list (with Substack), resume from the printer, the film slate you can draw on, and
   current obsessions.
   Author: Unnati Bukhariya · Created: 2026-12-15 · Last updated: 2026-12-16 (v160)
   Change history:
   - 2026-12-16 (v160): the painting card leads with two of her paintings (assets/hobbies/paint-0, paint-1).
   - 2026-12-16 (v150): bookshelf tabs are Read this year, My poems and My essays (all her own writing, plus
     "Substack coming soon"); empty tabs removed.
   - 2026-12-16 (v149): a reader for her own poems and essays (UBX_READ), from assets/writing/writing.js.
   - 2026-12-16 (v143): every book on the reading list comes off the shelf and opens to my review.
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
/* (v143) Unnati's reviews, shown inside each book when it comes off the shelf: [one-line verdict, review paragraphs, the line that stays] */
const REV={
 'The Vegetarian':['A quiet refusal that turns into a scream.',
  ['Yeong-hye stops eating meat, and that is the whole plot, the way a single crack is the whole earthquake. Han Kang never lets her speak for herself. We hear her through a husband who wanted an unremarkable wife, a brother-in-law who wants a canvas, a sister who wants everyone to just be all right.',
   'Each of them is sure they are looking at her. Each of them is looking at a mirror. The book is short, cold and very beautiful, like a knife left out in the snow, and it asks a question I have not stopped turning over: how much of a body belongs to the person living in it?'],
  'She wanted to become a tree. By the end I understood why.'],
 'Dracula':['A horror novel told entirely in paperwork, and somehow that is the scariest part.',
  ['Diaries, letters, telegrams, a ship\'s log, a newspaper clipping: Stoker builds his monster out of documents, so the dread arrives the way real dread does, in pieces, from people who do not yet know what they are describing.',
   'Under the cape and the castle it is a story about the terror of being changed by something from outside, and about a group of ordinary, slightly ridiculous people who decide to stay up all night and fight it anyway. The Count is barely on the page. He does not need to be. The gaps between the letters are where he lives.'],
  'Nothing is as frightening as a careful man writing down what he cannot explain.'],
 'The Book Thief':['Death narrates, and he is the gentlest voice in the book.',
  ['Liesel steals her first book before she can read it. That is the heart of this novel: words as contraband, as shelter, as the one thing a war cannot ration. Zusak lets Death tell the story, and Death is tired, curious, a little in love with the colours of the sky.',
   'The sentences do strange, lovely things. Some of them hurt on purpose. Hans Hubermann and his accordion, Rudy and his lemon-coloured hair, a basement where a man paints over a book to write a new one. I knew how it would end. It still undid me.'],
  'Words can be stolen. They can also be the thing that saves you.'],
 'Unlocking the Moon':['A book I read slowly, the way you open a window at night.',
  ['Some books are loud about what they mean. This one is not. It works in the half-light, trusting the reader to sit with an image a little longer than is comfortable and to find the door in it on their own.',
   'I came to it tired and left it rested, which is the rarest thing I can say about any book. It reminded me that wonder is a practice, not a mood, and that the moon has been there every night, waiting for someone to look up properly.'],
  'Look up. Then look again.'],
 'Mahabharata':['Not a book so much as a whole sky of stories.',
  ['Everyone is right and everyone is wrong. That is what makes the Mahabharata feel more modern than most modern novels. Duty pulls against love, love pulls against justice, and even the gods cheat at dice. There are no clean heroes here, only people choosing, and paying.',
   'I grew up hearing these stories in pieces. Reading them whole is like stepping back far enough to see that the scattered stars were a constellation all along. In the middle of the battlefield sits the Gita, a pause in the war to ask what a person owes the world. It is still the best question I know.'],
  'Whatever is here is found elsewhere. What is not here is nowhere.'],
 'The God of Small Things':['A family tragedy written like a fever, in a language that rearranges itself to survive.',
  ['Roy breaks English and builds something better from the pieces: Capital Letters for Things That Matter, words run together, words said backwards by twins who share one mind between two bodies. In Ayemenem, the small things, a pickle factory, a boat, a moth, carry the weight of the large ones, caste, love, history, the Love Laws that decide who may be loved, and how, and how much.',
   'The plot is told from both ends at once, so you know the wound before you see the knife. It does not soften anything. It is furious and tender in the same breath, and it made me homesick for a place I have never lived.'],
  'Things can change in a day.'],
 'Fahrenheit 451':['A warning that arrived early and is still waiting at the door.',
  ['Bradbury imagined a world that burns books, and then the sharper idea underneath it: that people stopped reading first, and the fire only finished the job. Montag is a fireman who starts to wonder what is inside the things he destroys, which is how every rebellion starts, with a small, dangerous curiosity.',
   'The parlour walls that talk back, the seashell radios, the endless noise: it reads less like science fiction every year. It is a short book with a long shadow. I closed it and put my phone face down.'],
  'Stop reading, and the fire is only a formality.'],
 'The Secret History':['A murder mystery where the murder is on page one and the mystery is the people.',
  ['A handful of beautiful, clever students study Greek with a teacher who tells them beauty is terror, and they believe him. Tartt tells you who dies before the story begins, and the suspense becomes something worse: watching intelligent people talk themselves into anything.',
   'The prose is gorgeous and a little drunk on itself, which is exactly right, because so are they. Snow on a Vermont campus, cocktails, Homer, a creeping cold. It made me think about how easy it is to mistake being chosen for being good.'],
  'Beauty is terror. They should have taken that as a warning.'],
 'Kitchen Confidential':['A love letter to kitchens, written in grease, swearing and stubborn joy.',
  ['Bourdain pulls back the swinging door and shows you the burns, the bad decisions, the misfits who found a family on the line at two in the morning. It is funny and filthy and honest about the cost of loving something that never loves you back on schedule.',
   'Under the bravado is real tenderness: for the dishwasher who becomes a cook, for the perfect simple thing done right every single night. I read it and wanted to cook for everyone I know, badly and generously, with the music too loud.'],
  'Your body is not a temple, it\'s an amusement park. Enjoy the ride.']
};
window.UBX_BOOKS=BOOKS;
const ov=document.createElement('div');ov.id='ubx';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');document.body.appendChild(ov);
let mode='';
function open(kind){mode=kind;ov.className='on k-'+kind;ov.innerHTML=`<div class="ubx-in"><button class="ubx-x" data-x aria-label="Close">← Back to the room</button>${VIEWS[kind]()}</div>`;document.documentElement.classList.add('ubx-open');AFTER[kind]&&AFTER[kind]();ov.querySelector('[data-x]').focus({preventScroll:true})}
function close(){ov.className='';ov.innerHTML='';mode='';document.documentElement.classList.remove('ubx-open')}
ov.addEventListener('click',e=>{if(e.target.closest('[data-x]'))close();const pm=e.target.closest('[data-poem]');if(pm){window.UBX_READ(pm.dataset.poem);return}const bk=e.target.closest('[data-book]');if(bk&&!ov.querySelector('.rl-stage')){openBook(+bk.dataset.book,bk);return}const t=e.target.closest('[data-rtab]');if(t){ov.querySelectorAll('[data-rtab]').forEach(b=>b.classList.toggle('on',b===t));ov.querySelectorAll('.rl-pane').forEach(p=>p.hidden=p.dataset.pane!==t.dataset.rtab)}});
addEventListener('keydown',e=>{const stg=ov.querySelector('.rl-stage');if(e.key==='Escape'&&stg){stg._shut();return}if(e.key==='Escape'&&mode)close();const bk=e.target.closest&&e.target.closest('[data-book]');if(bk&&(e.key==='Enter'||e.key===' ')&&!stg){e.preventDefault();openBook(+bk.dataset.book,bk)}});
/* (v143) a book comes off the shelf: it lifts out of its gap, flies to the middle, and the cover swings open to
   show my review (verdict and title on the left page, the review on the right). Click outside or Close to put it back. */
function openBook(i,spine){const [t,a]=BOOKS[i],R=REV[t]||['','',''],c=[...spine.classList].find(k=>/^c\d$/.test(k))||'c0',r=spine.getBoundingClientRect();
 const st=document.createElement('div');st.className='rl-stage';st.innerHTML=`<div class="rl-tome ${c}"><div class="rl-pg rl-right"><p class="rl-k">My review</p>${(R[1]||[]).map(p=>`<p>${esc(p)}</p>`).join('')}${R[2]?`<p class="rl-stay"><span>The line that stays</span>${esc(R[2])}</p>`:''}</div>
  <div class="rl-cover"><div class="rl-front ${c}"><b>${esc(t)}</b>${a?`<small>${esc(a)}</small>`:''}<i></i></div><div class="rl-back"><p class="rl-k">From the shelf</p><h3>${esc(t)}</h3>${a?`<p class="rl-au">${esc(a)}</p>`:''}<p class="rl-verdict">${esc(R[0])}</p><p class="rl-sig">Unnati</p></div></div></div>
  <button class="rl-close" aria-label="Put the book back">Put it back</button>`;
 ov.appendChild(st);const tome=st.querySelector('.rl-tome'),cov=st.querySelector('.rl-cover');
 const cr=cov.getBoundingClientRect(),dx=(r.left+r.width/2)-(cr.left+cr.width/2),dy=(r.top+r.height/2)-(cr.top+cr.height/2);
 tome.style.transform=`translate(${dx}px,${dy}px) scale(${r.width/cr.width},${r.height/cr.height})`;spine.classList.add('out');
 requestAnimationFrame(()=>requestAnimationFrame(()=>{st.classList.add('in');tome.style.transform='';setTimeout(()=>st.classList.add('open'),650)}));
 const shut=()=>{if(st.dataset.closing)return;st.dataset.closing=1;st.classList.remove('open');setTimeout(()=>{const r2=spine.getBoundingClientRect(),c2=cov.getBoundingClientRect();st.classList.remove('in');
  tome.style.transform=`translate(${(r2.left+r2.width/2)-(c2.left+c2.width/2)}px,${(r2.top+r2.height/2)-(c2.top+c2.height/2)}px) scale(${r2.width/c2.width},${r2.height/c2.height})`;
  setTimeout(()=>{spine.classList.remove('out');st.remove()},600)},700)};
 st.addEventListener('click',e=>{if(e.target===st||e.target.closest('.rl-close'))shut()});st.querySelector('.rl-close').focus({preventScroll:true});st._shut=shut}

const VIEWS={
 reading:()=>`<div class="ubx-hd"><p class="ubx-k">The bookshelf</p><h2>My reading list</h2><p class="ubx-sub">Pull a book off the shelf to read my review, or open my own poems and essays.</p></div>
  <div class="rl-tabs">${[['books','Read this year'],['poetry','My poems'],['essays','My essays']].map(([k,l],i)=>`<button data-rtab="${k}" class="${i?'':'on'}">${l}</button>`).join('')}</div>
  <div class="rl-pane" data-pane="books"><div class="rl-spines">${BOOKS.map(([t,a],i)=>`<div class="rl-book c${i%6}" data-book="${i}" role="button" tabindex="0" aria-label="Read my review of ${esc(t)}"><b>${esc(t)}</b>${a?`<small>${esc(a)}</small>`:''}</div>`).join('')}</div></div>
  <div class="rl-pane" data-pane="poetry" hidden><div class="rl-poems">${(window.UB_WRITING||[]).filter(w=>w.kind==='Poetry').map(w=>`<button class="rl-poem" data-poem="${w.id}">${w.img?`<img src="${w.img[0]}" alt="" loading="lazy">`:''}<span><b>${esc(w.t)}</b><small>${esc(w.d)}</small></span></button>`).join('')}</div></div><div class="rl-pane" data-pane="essays" hidden><div class="rl-essays">${(window.UB_WRITING||[]).filter(w=>w.kind!=='Poetry').map(w=>`<button class="rl-essay" data-poem="${w.id}"><small>${esc(w.kind)}</small><b>${esc(w.t)}</b><span>${esc(w.d)}</span></button>`).join('')}</div><p class="rl-soon">Substack coming soon</p></div>
  ${SUBSTACK?`<a class="rl-sub" href="${SUBSTACK.url}" target="_blank" rel="noopener"><span class="rl-sub-k">Substack</span><b>${esc(SUBSTACK.name)}</b><span>${esc(SUBSTACK.blurb)}</span><i>Read on Substack ↗</i></a>`:''}`,
 piece:()=>{const w=(window.UB_WRITING||[]).find(x=>x.id===window.__piece)||{};const md=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\*(.+?)\*/g,'<em>$1</em>');
  return `<div class="ubx-hd"><p class="ubx-k">${esc(w.kind||'Writing')}</p><h2>${esc(w.t||'')}</h2><p class="ubx-sub">By Unnati Bukhariya</p></div><article class="wp ${w.id==='malleable'?'wp-hand':''}">${w.img?`<div class="wp-pages">${w.img.map(u=>`<img src="${u}" alt="${esc(w.t)}, as I made it" loading="lazy">`).join('')}</div><p class="wp-k">In type</p>`:''}${w.lines?`<div class="wp-poem">${w.lines.map(l=>l?`<p>${md(l)}</p>`:'<br>').join('')}</div>`:''}${(w.p||[]).map(p=>`<p>${esc(p)}</p>`).join('')}</article>`},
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
window.UBX={open,close};window.UBX_READ=id=>{window.__piece=id;open('piece')};
document.addEventListener('click',e=>{const b=e.target.closest('[data-ubx]');if(b){e.preventDefault();open(b.dataset.ubx)}});
})();
