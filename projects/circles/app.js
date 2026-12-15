const paths = {
 circles:'M14 3a7 7 0 1 0 0 14 7 7 0 1 0 0-14M10 7a7 7 0 1 0 0 14 7 7 0 1 0 0-14',
 music:'M9 17V6l11-3v12M9 10l11-3M9 17a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0M20 15a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0',
 art:'M8 14 18 3q4-2 3 2L11 17M8 14q-4-1-4 4l-2 3q10 1 9-4Z',
 games:'M7 6h10q4 0 5 12-1 5-7-2H9q-6 7-7 2Q3 6 7 6ZM6 11h4m-2-2v4m7-1h.3m2-2h.3',
 books:'M12 7Q8 4 2 5v14q6-1 10 2 4-3 10-2V5q-6-1-10 2v14',
 coffee:'M3 9h14v5a7 7 0 0 1-14 0ZM17 10q8-1 3 5l-3 1M7 5V3m5 2V2',
 heart:'M12 21 3 12C-2 4 8 1 12 7 16 1 26 4 21 12Z',
 back:'M20 12H4m7-7-7 7 7 7',next:'M4 12h16m-7-7 7 7-7 7',
 pass:'M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4ZM15 6v2m0 3v2m0 3v2',
 check:'M4 12l5 5L20 6',shield:'M12 2 3 6q0 12 9 16 9-4 9-16ZM8 12l3 3 5-6',
 chat:'M4 17Q-2 4 12 3q10 0 10 9t-14 8l-5 2ZM8 11h8m-8 4h5',
 reset:'M4 10a8.5 8.5 0 1 1 1 7M4 4v6h6'
}
const icon = key => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`
const events = [
 ['music','jazz','Jazz after dark','Fri · 7:30 PM','The Blue Room','1.2','Pair up to trade a favorite song before a live brass set.','What song do you wish you could hear again for the first time?'],
 ['art','art','Paint in pairs','Sat · 2 PM','Studio Eight','0.8','Swap canvases every ten minutes and take a shared painting home.','Which color sums up your week?'],
 ['coffee','coffee','The coffee club','Sun · 10 AM','Bean House','2.1','Taste three local roasts and try pouring a latte heart together.','What’s your go-to order?'],
 ['games','games','Arcade rivals','Sat · 6 PM','Pixel Hall','1.6','Pick a teammate for a round of retro arcade classics.','Which game brings back memories?'],
 ['books','books','Paperback swap','Sun · 3 PM','Chapter One','0.5','Bring a book you love. Leave with a recommendation from someone new.','Which book would you give to a stranger?']
].map(([type,pic,name,time,venue,miles,about,prompt],id)=>({type,pic,name,time,venue,miles,about,prompt,id}))
const people = [['Maya','maya','Always chasing live music and good dumplings.'],['Theo','theo','Weekend cyclist. Ask me about my rescue dog.'],['Liv','liv','I take a film camera everywhere.']]
const root = document.querySelector('main')
const initial = () => ({filter:'all',id:0,verified:false,saved:[],plans:{}})
let state = initial(), page='intro', person=0, previous='home'
const btn=(action,label,cls='',attrs='')=>`<button type="button" class="${cls}" data-action="${action}" ${attrs}>${label}</button>`
const round=(action,key,title)=>btn(action,icon(key),'round',`aria-label="${title}"`)
const cta=(action,label)=>btn(action,label,'cta')
const badge=key=>`<div class="badge big">${icon(key)}</div>`
const photo=i=>`<img class="big" src="photos/${people[i][1]}.webp" alt="${people[i][0]}">`
const brand=`<b>${icon('circles')}circles</b>`
const header=(back,label)=>`<header>${back?round(back,'back','Back'):brand}${label||''}${round('reset','reset','Restart demo')}</header>`
const nav=()=>'<nav>'+[['home','circles','Explore'],['saved','heart','Saved'],['plans','pass','My plans']].map(([to,key,title])=>btn(to,icon(key)+title,page===to?'on':'')).join('')+'</nav>'
const item=e=>btn('open:'+e.id,`<img src="photos/${e.pic}.webp" alt=""><span><strong>${e.name}</strong><small>${e.time} · ${e.miles} mi</small></span>${icon('next')}`,'item')
const escapeText=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;')
const bubble=t=>`<div class="bubble mine">${escapeText(t)}</div>`
const composer=`<form><input required maxlength="300" aria-label="Message" placeholder="Write a message…"><button class="round" aria-label="Send">${icon('next')}</button></form>`
function render(){
 const {id,filter,plans,saved}=state, e=events[id], plan=plans[id]
 const list=events.filter(x=>filter==='all'||x.type===filter), first=list[0]
 const card=(x,detail=false)=>`<div class="card" style="--pic:url(photos/${x.pic}.webp)">
 <span class="pill">${x.time}</span>${btn('save:'+x.id,icon('heart'),'round',`aria-label="Save event" aria-pressed="${saved.includes(x.id)}"`)}
 <h1>${x.name}</h1><small>${x.venue} · ${x.miles} mi</small>
 ${detail?'':btn('open:'+x.id,'View event '+icon('next'),'stretch')}</div>`
 const [name,,bio]=people[person]
 const center=(content,back)=>header(back)+`<div class="center sectionBody">${content}</div>`
 const summary=`<strong>${e.name}</strong>${e.time} · ${e.venue}`
 function screen(){
 switch(page){
 case 'intro':return `<header>${brand}</header><div class="orbit">${icon('circles')}${events.map(({type},i)=>{
 const a=i*2*Math.PI/5
 return btn('filter:'+type,icon(type),'',`aria-label="Explore ${type}" style="left:${37+50*Math.sin(a)}%;top:${37-50*Math.cos(a)}%;animation-delay:-${i}s"`)
 }).join('')}</div><div><h1>Meet over<br>something<br>you love.</h1></div><p>Pick an interest or see what’s nearby.</p>${cta('home','Explore Circles '+icon('next'))}<small>Interactive concept · Sample events</small>`
 case 'home':return header()+`<div><div class="eyebrow">Los Angeles · This weekend</div><h1>Find your circle</h1></div>
 <div class="chips">${['all',...events.map(x=>x.type)].map(t=>btn('filter:'+t,(t==='all'?'':icon(t))+t[0].toUpperCase()+t.slice(1),filter===t?'active':'')).join('')}</div>
 ${card(first)}${list.length>1?'<h2>More nearby</h2>'+list.slice(1).map(item).join(''):btn('filter:all','See all events','on')}`+nav()
 case 'saved':case 'plans':{
 const rows=events.filter(x=>page==='saved'?saved.includes(x.id):plans[x.id])
 return header()+`<h1>${page==='saved'?'Saved events':'My plans'}</h1>`+(rows.map(item).join('')||'<p>'+ (page==='saved'?'Tap the heart on an event to keep it here.':'Your confirmed spots will appear here.')+'</p>'+cta('home','Browse events'))+nav()
 }
 case 'detail':return header(previous,'Event details')+card(e,true)+`<div class="row"><b>Free · 90 min</b><span class="pill">${plan?'You’re in':'3 spots left'}</span></div><p>${e.about}</p>
 <div class="panel"><strong>Sam · Verified host</strong><p>12 people max · 21+ only</p><p>Everyone checks in. Photos stay hidden until the event ends.</p></div>`+cta(plan?'ticket':state.verified?'confirm':'verify',plan?'View my plan':'Join this circle')
 case 'verify':return center(badge('shield')+`<h1>A face behind<br>every RSVP</h1><p>Photo verification is required to join. This demo skips the camera and uses no personal data.</p>${cta('verified','Simulate photo verification')}`,'detail')
 case 'confirm':return header('detail')+`<h1>Ready to join?</h1><div class="panel">${summary}</div><strong>✓ Photo verified</strong><p>Your first name appears in the group chat. Only people who check in can see each other’s profiles after the event.</p><p>By joining, you confirm you’re 21+ and agree to respect others’ boundaries.</p>${cta('join','Confirm free RSVP')}`
 case 'ticket':return header('plans','My plans')+`<h1>${plan.done?'Your recap':plan.live?'Circle mode':'You’re in!'}</h1><div class="ticket">${icon('pass')}<h1>${e.name}</h1>${e.time} · ${e.venue}<hr>${plan.live?'Checked in · +10 Circle Points':'Show host code   C–42'+id+'   at the door'}</div>`+(plan.done?cta('recap','See who was there'):plan.live?`<div class="panel"><div class="eyebrow">Round 1 · Ask a partner</div><h2>${e.prompt}</h2></div>${cta('finish','Simulate event ending')}`:cta('checkin','Simulate host check-in'))+(!plan.done?btn('chat',icon('chat')+' Circle chat','pill'):'')+(!plan.live?btn('cancel','Cancel RSVP','on'):'')+nav()
 case 'cancel':return center('<h1>Release your spot?</h1><p>You’ll leave the group chat and lose your messages.</p>'+cta('release','Yes, cancel RSVP')+btn('ticket','Keep my spot'),'ticket')
 case 'chat':return header('ticket','Circle chat')+`<h2>${e.name}</h2><small>First names only · Closes when the event ends</small><div class="bubble"><b>Sam · Host</b><br>Meet by the front door. Look for my red hat!</div><div class="bubble"><b>Maya</b><br>Anyone else coming solo?</div>${plan.chat.map(bubble).join('')}<div class="bottom"></div>${composer}`
 case 'recap':return header('ticket')+`<div class="eyebrow">${e.name} · +10 points</div><h1>Who clicked?</h1><p>Only checked-in guests appear here. Likes stay private unless they’re mutual.</p>${people.map(([n,p],i)=>btn('profile:'+i,`<img src="photos/${p}.webp" alt=""><span>${n}<br><small>${plan.likes.includes(i)?i===0?'Matched · Message':'Like sent':'View profile'}</small></span>${icon('next')}`,'item')).join('')}`+nav()
 case 'profile':return center(photo(person)+`<h1>${name}</h1><p>${bio}</p>`+(plan.likes.includes(person)?person===0?cta('dm','Message Maya'):'Like sent privately':cta('like',icon('heart')+' Like '+name))+btn('recap','Back to the group'),'recap')
 case 'match':return center(photo(0)+`<h1>It’s a match!</h1><p>You and Maya both liked each other after ${e.name}.</p>${cta('dm','Send a message')}`,'recap')
 case 'dm':return header('recap','Maya')+`<p>You met at ${e.name}.</p><div class="bubble">So glad we met! Want to grab coffee?</div>${plan.dm.map(bubble).join('')}<div class="bottom"></div>${composer}`
 }
 }
 root.innerHTML=`<section class="${page==='intro'?'intro':''}">${screen()}</section>`
 root.scrollTop=['dm','chat'].includes(page)?root.scrollHeight:0
}
root.onclick=event=>{
 const button=event.target.closest('[data-action]')
 if(!button)return
 const [action,arg]=button.dataset.action.split(':')
 const {id,saved,plans}=state, plan=plans[id]
 switch(action){
 case 'reset':state=initial();page='intro';break
 case 'filter':state.filter=arg;page='home';break
 case 'open':previous=page;state.id=+arg;page=plans[arg]?'ticket':'detail';break
 case 'save':state.saved=saved.includes(+arg)?saved.filter(i=>i!==+arg):[...saved,+arg]
 button.setAttribute('aria-pressed',state.saved.includes(+arg));return
 case 'verified':state.verified=true;page='confirm';break
 case 'join':plans[id]={chat:[],dm:[],likes:[]};page='ticket';break
 case 'release':delete plans[id];page='plans';break
 case 'checkin':plan.live=true;break
 case 'finish':plan.done=true;page='recap';break
 case 'profile':person=+arg;page='profile';break
 case 'like':plan.likes.push(person);page=person===0?'match':'profile';break
 default:page=action
 }
 render()
}
root.onsubmit=event=>{
 event.preventDefault()
 const message=event.target.querySelector('input').value.trim()
 if(!message)return
 state.plans[state.id][page].push(message)
 render()
 root.querySelector('input').focus()
}
render()
