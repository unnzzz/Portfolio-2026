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
Object.assign(paths,{
 Karaoke:'M9 12a6 6 0 1 1 3 3l-8 7-2-2zM10 6l8 8',
 Hiking:'M3 21l4-7 2-6 5 3 5 1m-8-2-1 5 5 6m3-12v12M6 5l-3 7M15 4a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
 sliders:'M2 7h4m4 0h12M2 17h12m4 0h4M6 4v6h4V4ZM14 14v6h4v-6Z',
 group:'M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21q0-7 8-7t8 7M17 5q6 3 0 6m1 3q4 1 4 6',
 lock:'M7 10V7a5 5 0 0 1 10 0v3M4 10h16v11H4zM12 14v3',
 photo:interests[4][6],Music:paths.music,Arts:paths.art,Gaming:paths.games,Reading:paths.books,Photography:interests[4][6],Travel:interests[7][6]
})
const root=document.querySelector('main')
const events=[
 ['Saturday Night Karaoke','Karaoke','karaoke','27th August | 8 PM',5,'Weary Lovers Bar, Santa Monica'],
 ['Griffith Park Hike','Hiking','hike','27th August | 3 PM',7,'Griffith Observatory'],
 ['Hollywood Sign Hike','Hiking','la','26th August | 4 PM',10,'Brush Canyon Trail'],
 ['Singles Karaoke','Karaoke','singer','25th August | 7 PM',8,'Sunset Lounge'],
 ['Summer Flowers Hike','Hiking','sunset','25th August | 10 AM',9,'Runyon Canyon'],
 ['Sunset Sessions','Music','stage','28th August | 6 PM',3,'Echo Park'],
 ['Jazz on the Strip','Music','jazz','29th August | 7 PM',2,'Blue Room'],
 ['Arcade Night','Gaming','games','30th August | 6 PM',4,'Barcade'],
 ['Paint in Pairs','Arts','art','31st August | 2 PM',2,'Studio Eight'],
 ['Paperback Swap','Reading','books','31st August | 1 PM',6,'Book Alley'],
 ['Photo Walk','Photography','sing','31st August | 8 PM',5,'The Greek Theatre'],
 ['Travel Stories','Travel','coffee','31st August | 9 AM',4,'Sunrise Café']
]
const people=['Chelsea, 24','Jordan, 24','Jas, 22','Stephanie, 21'], portraits=['maya','man','friends','girl']
const button=(a,t,c='',label='')=>`<button data-action="${a}" class="${c}" aria-label="${label||a}">${t}</button>`
const img=p=>p.startsWith('blob:')?'<img src="'+p+'" alt="Your event photo">':`<img src="photos/${p}.webp" alt="">`
const statusBar='<div class="status" aria-hidden="true"><b>9:41</b><svg viewBox="0 0 58 14" fill="currentColor"><path d="M0 11V8h3v3zm4 0V6h3v5zm4 0V4h3v7zm4 0V2h3v9zM19 5q7-7 14 0l-1.6 1.6q-5.4-5-10.8 0zm3 3q4-4 8 0l-1.6 1.6q-2.4-2-4.8 0zm2.5 2.6q1.5-1.5 3 0L26 12z"/><rect x="37" y="2" width="18" height="10" rx="2" fill="none" stroke="currentColor"/><rect x="38.5" y="3.5" width="15" height="7" rx="1.3"/><path d="M56 5q3 2 0 4z"/></svg></div>'
const brand='<div class="wordmark"><img src="../../assets/img/logos/tinder.svg" alt="">tinder</div>'
const cta=(a,t)=>button(a,t,'cta')
const bar=(back,t,right='')=>`<header>${button(back,'×')}<strong>${t}</strong>${right||'<i></i>'}</header>`
let page='intro',id=0,slide=0,person=0,filters=[],distance=10,plans=[],current=0,overlay='',sort='All',intent="Everyone",age=45,origin='home',draft=null,hostVerified=false,homeScroll=0,chipScroll=0
const makeSession=()=>({star:false,seen:[],stage:0,messages:[],likes:[],rating:0,hostRating:0,photos:[]})
const sessions=events.map(makeSession)
paths.user='M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0Z'
paths.calendar='M4 5h16v16H4ZM8 3v4m8-4v4M4 10h16m-12 5h3'
paths.pin='M12 22Q4 14 4 9a8 8 0 0 1 16 0q0 5-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0'
const nav=()=>'<nav>'+[['home','Circles','circles'],['plans','My events','calendar'],['inbox','Chats','chat'],['account','Profile','user']].map(([a,label,key])=>button(a,(a==='home'?logo():icon(key))+'<small>'+label+'</small>',page===a?'active':'',label)).join('')+'</nav>'
const grid=(items)=>'<div class="grid">'+items.join('')+'</div>'
const tile=(action,pic,title,sub,type)=>button(action,img(pic)+(type?'<i class="'+type+'">'+icon(type)+'</i>':'')+'<span>'+title+'<small>'+sub+'</small></span>','tile',title)
const card=i=>tile('open:'+i,events[i][2],events[i][0],events[i][3].replace('th August |',' Aug ·')+'<br>'+icon('pin')+events[i][4]+' mi',events[i][1])
root.onchange=e=>{
 const el=e.target
 if(el.type==='file'){
 for(const file of el.files)if(file.type.startsWith('image/'))sessions[id].photos.push(URL.createObjectURL(file))
 overlay=''
 render('album')
 }
}
const drafts={}
const escapeText=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const attendeeOrder=()=>sort==='Distance'?[2,0,3,1]:sort==='Long-term'?[0,1]:sort==='Women'?[0,2,3]:[0,1,2,3]
// Sample attendee ranges and social preferences correspond to each event.
const audiences=[[21,'Both'],[23,'Long-term'],[20,'New friends'],[25,'Long-term'],[19,'Both'],[21,'New friends'],[27,'Long-term'],[20,'New friends'],[24,'Both'],[22,'Long-term'],[21,'New friends'],[23,'Both']]
const categories=[...new Set(events.map(e=>e[1]))]
const visibleEvents=()=>events.map((_,i)=>i).filter(i=>{
 const event=events[i], [minAge,goal]=audiences[i]||[19,'Both']
 return (!filters.length||filters.includes(event[1])) && event[4]<=distance && minAge<=age &&
  (intent==='Everyone'||goal==='Both'||goal===intent)
})
function filterBar(){
 const count=filters.length+Number(age<45)+Number(distance<10)+Number(intent!=='Everyone')
 const chips=filters.length?filters:['Karaoke','Hiking','Music']
 return '<div class="chips">'+button('filters',icon('sliders')+(count?' '+count:''),count?'applied':'','Event filters')+
 button('clear','All',!count?'selected':'')+
 chips.map(t=>button('filter:'+t,t+(filters.length?' ×':''),filters.includes(t)?'selected':'')).join('')+'</div>'
}
function filterScreen(){
 const goals=['Everyone','Long-term','New friends']
 const slider=(key,title,min,max,val,display)=>'<div class="rangeTitle"><label for="'+key+'">'+title+'</label><output for="'+key+'">'+display+'</output></div><input aria-label="'+title+'" type="range" id="'+key+'" min="'+min+'" max="'+max+'" value="'+val+'" style="--fill:'+100*(val-min)/(max-min)+'%">'
 return '<header>'+button('discard','×','','Discard changes')+'<strong>Filters</strong>'+button('resetFilters','Reset')+'</header>'+
 '<article><h2>What sounds fun?</h2><p>Pick as many interests as you like.</p><div class="choices">'+
 categories.map(t=>button('toggle:'+t,icon(t)+t+(filters.includes(t)?icon('check'):''),filters.includes(t)?'selected':'',t)).join('')+
 '</div><div class="controls">'+slider('distance','Distance',1,10,distance,'Within '+distance+' mi')+slider('age','Attendee ages',21,45,age,'19 – '+age)+'</div>'+
 '<h3>Looking for</h3><div class="goals">'+goals.map(t=>button('intent:'+t,t,t===intent?'selected':'')).join('')+'</div></article>'+
 '<footer aria-live="polite">'+cta('apply','Show events')+'</footer>'
}
function updateCount(){
 const n=visibleEvents().length,b=root.querySelector('[data-action=apply]')
 b.textContent=n?'Show '+n+(n===1?' event':' events'):'No matches · Reset filters'
 b.classList.toggle('none',!n)
}
root.oninput=e=>{
 const el=e.target
 if(el.type!=='range')return
 const isAge=el.id==='age'
 if(isAge)age=+el.value
 else distance=+el.value
 el.style.setProperty('--fill',100*(el.value-el.min)/(el.max-el.min)+'%')
 const display=isAge?'19 – '+age:'Within '+distance+' mi'
 el.previousElementSibling.querySelector('output').textContent=display
 el.setAttribute('aria-valuetext',display)
 updateCount()
}
const karaokePrompt='What’s your most humbling karaoke memory?'
function render(next=page){
 clearTimeout(animationTimer)
 const entering=next!==page
 const composer=root.querySelector('.chat form input,.dm form input')
 if(composer&&composer.dataset.session)drafts[composer.dataset.session]=composer.value
 page=next
 const [name,type,pic,time,miles,venue]=events[id], s=sessions[id]
 const promptText=type==='Karaoke'?karaokePrompt:'What first got you into '+type.toLowerCase()+'?'
 const title=type==='Karaoke'?'Karaoke Night':type
 const pics=events[id][6]?[pic,'group','party','stage']:id===0?['karaoke','club','party','stage']:[pic,type==='Hiking'?'group':'party',type==='Hiking'?'hike':'sing',type==='Hiking'?'sunset':'club']
 const album=[...new Set([...s.photos,...pics,'party','group'])]
 const groupBar=`<header>${button(page==='chat'?'inbox':'chat','‹','','Back')}<center><i class="round">${icon(type)}</i><small>${name} with Chappell</small></center>${s.stage>=2?button('album',icon('photo'),page==='album'?'active':'','Photos'):''}${button('attendees',icon('group'),page==='attendees'?'active':'','Attendees')}</header>`
 const actions=`<div class="actions">${button('pass','×','','Pass')}${button('star','★','','Super like')}${button('like',icon('heart'),'','Like')}</div>`
 const heading='<h3>'+name+'<small>'+time+'</small></h3>'
 let body=''
 switch(page){
 case 'intro':body=opening()+button('skip','Skip','skip');break
 case 'gate':body=verification();break
 case 'home':
 body='<div class="mast"><i>'+logo()+'</i>Circles'+button('host','+','plus','Host an event')+'</div>'+filterBar()+'<article>'+(visibleEvents().length?grid(visibleEvents().map(card)):'<center class="empty">No events match these preferences.'+cta('clear','Clear filters')+'</center>')+'</article>'+nav();break
 case 'filters':
 body=filterScreen();break
 case 'deck':
 body=bar(origin,title)+`<div class="hero" tabindex="0">${img(pics[slide])}<div class="progress">${pics.map((_,i)=>button('slide:'+i,'',slide===i?'lit':'')).join('')}</div>${slide===3&&!s.stage?'<center class="locked">'+icon('lock')+'Unlock location 48 hours before the event</center>':''}
 <div class="copy"><strong>${id?20:7} going</strong>${button('info','i','info','Event details')}<h2>${name}</h2>${time}<small>${s.stage?icon('pin')+' '+venue:slide===1?'Ages '+(audiences[id]?.[0]||19)+' and up · '+(audiences[id]?.[1]==='Both'||!audiences[id]?'Dating and friendship':audiences[id][1]):''+miles+' miles away<br>'+(type==='Karaoke'?'Sing your heart out with fellow music lovers.':'Meet new people over a shared interest.')}</small>${s.stage?button('chat','See group chat','white'):plans.includes(id)?button('plan:'+id,'View RSVP · Skip ahead','white'):''}</div></div>${plans.includes(id)?'':actions}`;break
 case 'success':
 body=`<div class="hearts">♥<span>♥</span><b>♥</b>${icon(type)}</div><b>${s.star?'Super liked!':'You’re going!'}</b>${heading}<p>Chat and location unlock in 26 hours,<br>two days before your event.</p>${icon('lock')}${button('inbox','View my chats →','white')}`;break
 case 'plans':case 'inbox':{
 const mine=page==='plans'
 const empty='<center class="empty">'+icon(mine?'calendar':'chat')+'<h2>'+(mine?'No plans yet':'No chats yet')+'</h2><p>'+(mine?'Find an activity you’d love to try.':'Join an event to meet the group.')+'</p>'+cta('home','Explore Circles')+'</center>'
 const items=plans.map(i=>{
 const [event,kind,photo,when]=events[i],plan=sessions[i]
 if(mine){
 const status=plan.hostRating?'Attended':plan.stage===2?'Checked in':plan.stage?'Chat open':'Going'
 return '<div class="booking">'+button('open:'+i,img(photo)+'<span><small>'+status+'</small>'+event+'<small>'+when+'</small></span>','row',event)+button('plan:'+i,icon(plan.stage?'chat':'lock')+(plan.stage?'Open group chat':'Chat opens in 26h · Skip ahead')+' ›','access')+'</div>'
 }
 const last=plan.messages.filter(m=>m.page==='chat').at(-1)
 return button('plan:'+i,img(photo)+'<span>'+event+'<small>'+(plan.stage?(last?escapeText(last.text):'Group chat · Say hello'):'Locked for 26h · Skip ahead →')+'</small></span>'+icon(plan.stage?'next':'lock'),'row',event)
 }).join('')
 const matches=plans.filter(i=>sessions[i].likes.includes(0)).map(i=>button('dm:'+i,img('maya')+'<span>Chelsea<small>'+events[i][0]+'</small></span>'+icon('next'),'row','Message Chelsea')).join('')
 body='<div class="mast">'+(mine?'My events':'Chats')+'</div><article>'+(plans.length?((mine?'<p class="quota">'+plans.length+' of 2 weekly RSVPs used</p>':'<h3>Event groups</h3>')+items+(!mine&&matches?'<h3>Matches</h3>'+matches:'')):empty)+'</article>'+nav()
 break
 }
 case 'chat':case 'dm':
 body=(page==='chat'?groupBar:bar('inbox','Chelsea'))+'<article>'+(page==='chat'?'<div class="question">'+img('liv')+'<b>Meeting point</b><small>'+venue+'</small><br><b>Question by Chappell</b><h3>'+promptText+'</h3>'+button('reply','Answer question','reply')+'</div>'+button('profile','Zhu · View answer ›','sender')+'<p>'+(type==='Karaoke'?'I’m so ready to lose my voice 🎤':'Excited to meet everyone!')+'</p>':'<center class="empty">'+img('maya')+'You matched with Chelsea at '+name+'.</center>')+'</article>'+(page==='chat'&&s.stage===1?cta('arrival','Skip to check-in →'):'')+'<form><input placeholder="Type a message" maxlength="240" required><button>Send</button></form>';break
 case 'profile':
 body=bar('chat',title)+'<article><div class="panel"><b>Question</b><h3>'+promptText+'</h3>'+(type==='Karaoke'?'I forgot the words to “Girls Just Want to Have Fun”.':'A friend invited me and I’ve loved it ever since.')+'<p>Zhu, 23 (He/Him)</p></div><div class="panel">Interests<p>Painting · Photography · Dungeons and Dragons</p>Attended 4 circles<br>Looking to make new friends in LA.</div>'+cta('chat','Back to chat')+'</article>';break
 case 'attendees':case 'album':
 body=groupBar+'<center>'+time+'</center><article>'+(page==='album'?grid(album.map((p,i)=>tile('zoom:'+p,p,'','',''))): '<div class="chips">'+['All','Long-term','Distance','Women'].map(t=>button('sort:'+t,t,sort===t?'selected':'')).join('')+'</div>'+grid((attendeeOrder()).map(i=>tile('person:'+i,portraits[i],people[i],sort==='Distance'?[2,6,1,4][i]+' mi away':'Tinder University'))))+'</article>'+cta(s.hostRating?'share':'rate',s.hostRating?'Event recap':'Finish event');break
 case 'person':
 body=bar('attendees',title)+'<div class="hero" tabindex="0">'+img(portraits[person])+'<div class="copy"><strong>You attended a Circle together</strong><h2>'+people[person]+' ✓</h2>Painting · Photography</div></div>'+actions;break
 case 'account':
 body='<div class="mast">Profile</div><article><center>'+img('liv')+'<h2>Photo verified ✓</h2><p>'+plans.length+' of 2 weekly RSVPs used</p></center>'+cta('filters','Event preferences')+cta('host','Host an event')+button('reset','Restart demo')+'</article>'+nav();break
 case 'host':
 body=bar('home','Host an event')+'<article>'+(hostVerified?
 '<form id="create"><label>Event name<input name="event" required maxlength="36" placeholder="Sunday coffee club"></label><label>Activity<select name="kind">'+[...new Set(events.map(e=>e[1]))].map(t=>'<option>'+t+'</option>').join('')+'</select></label><label>Starts<input name="time" type="datetime-local" required></label><label>Venue<input name="venue" required maxlength="50"></label><button class="cta">Create demo event</button></form>':
 '<center class="empty">'+icon('shield')+'<h2>Get verified to host</h2><p>Hosts complete a background check before creating an event. This demo uses no personal data.</p>'+cta('hostCheck','Simulate background check')+'</center>')+'</article>';break
 case 'done':
 body=bar('attendees','Event recap')+'<article><center class="empty"><h2>You’re all caught up</h2>'+cta('inbox','View chats')+cta('attendees','View attendees')+'</center></article>';break
 }
 root.innerHTML='<section class="'+page+'">'+(['intro','gate'].includes(page)?'':statusBar)+body+'</section>'
 if(entering)root.firstChild.classList.add("enter")
 if(page==='intro')startIntro()
 for(const button of root.querySelectorAll('.chips button,.interests button'))button.setAttribute('aria-pressed',button.classList.contains('selected'))
 root.querySelector('nav .active')?.setAttribute('aria-current','page')
 if(page==='home'){
 root.querySelector('article').scrollTop=homeScroll
 root.querySelector('.chips').scrollLeft=chipScroll
 const item=root.querySelector('.selected')
 const strip=root.querySelector('.chips')
 if(item)strip.scrollLeft+=Math.min(0,item.getBoundingClientRect().left-strip.getBoundingClientRect().left)+Math.max(0,item.getBoundingClientRect().right-strip.getBoundingClientRect().right)
 }
 if(page==='filters'){
 updateCount()
 root.querySelectorAll('.choices button,.goals button').forEach(b=>b.setAttribute('aria-pressed',b.classList.contains('selected')))
 }
 if(['chat','dm'].includes(page)){
 const list=root.querySelector('article')
 const field=root.querySelector('form input')
 field.dataset.session=page+id
 field.value=drafts[page+id]||''
 for(const msg of s.messages.filter(m=>m.page===page)){
 const p=document.createElement('p');p.textContent=msg.text;p.className=msg.reply?'':'mine';list.append(p)
 }
 list.scrollTop=list.scrollHeight
 }
 if(overlay){
 const content={
 unlock:'Location and group chat unlocked'+cta('unlockNow','Reveal location'),
 arrival:'You’re at the event venue!<h1>🎉</h1>'+cta('checkin','See who checked in'),
 rate:'Rate the Event',hostRate:'Rate Your Host<br>Chappell, 26',
 share:'Share your event pictures<label class="upload">+ Add photos locally<input type="file" accept="image/*" multiple></label><div class="matches">'+pics.slice(0,2).map(img).join('')+'</div>'+cta('album','View event photos')+cta('swipe','Meet attendees'),
 match:'<h1>It’s a match!</h1>'+img('maya')+cta('dm:'+id,'Message Chelsea'),
 info:'Hosted by '+(events[id][6]?'you':'Chappell')+' · Photo verified<br>Free members can join two events per week.'+(plans.includes(id)&&s.stage<2?cta('cancel','Cancel RSVP'):''),
 cancel:'Leave this event and its group chat?'+cta('leave','Yes, cancel RSVP')+button('close','Keep my spot'),
 limit:'You’ve joined two events this week.'+cta('plans','My events')
 }
 const rating=['rate','hostRate'].includes(overlay)
 const index=album.indexOf(overlay)
 const photoView=index<0?'':img(overlay)+'<div class="photoNav">'+button('zoom:'+album[(index+album.length-1)%album.length],'‹','','Previous photo')+(index+1)+' / '+album.length+button('zoom:'+album[(index+1)%album.length],'›','','Next photo')+'</div>'
 root.insertAdjacentHTML('beforeend','<aside role="dialog" aria-modal="true" class="'+(['arrival','unlock'].includes(overlay)?'sheet':'')+'"><div>'+button('close','×','','Close')+heading+(content[overlay]||photoView)+(rating?'<div class="stars">'+[1,2,3,4,5].map(n=>button('rating:'+n,'★','',n+' stars')).join('')+'</div>':'')+'</div></aside>')
 root.querySelector('section').inert=true;root.querySelector('aside button').focus({preventScroll:true})
 }
}
function act(action){
 const [a,...parts]=action.split(':'),v=parts.join(':'),s=sessions[id],old=overlay
 if(page==='home'){
 homeScroll=root.querySelector('article').scrollTop
 chipScroll=root.querySelector('.chips').scrollLeft
 }
 overlay=''
 switch(a){
 case 'hostCheck':hostVerified=true;break
 case 'cancel':case 'share':overlay=a;break
 case 'leave':delete drafts['chat'+id];plans=plans.filter(i=>i!==id);sessions[id]=makeSession();return render('plans')
 case 'filters':draft={filters,distance,intent,age,page};return render('filters')
 case 'discard':if(draft)({filters,distance,intent,age}=draft);return render(draft?.page||'home')
 case 'intent':intent=v;break
 case 'apply':if(!visibleEvents().length)return act('resetFilters')
 homeScroll=chipScroll=0;return render('home')
 case 'resetFilters':case 'clear':age=45;intent='Everyone';filters=[];distance=10;homeScroll=chipScroll=0;break
 case 'skip':clearTimeout(animationTimer);root.querySelector('.intro').classList.add('playing');focusInterest(interests.length);return
 case 'focus':clearTimeout(animationTimer);focusInterest(+v,true);return
 case 'reset':location.reload();return
 case 'verify':return render('home')
 case 'toggle':filters=filters.includes(v)?filters.filter(t=>t!==v):[...filters,v];break
 case 'filter':homeScroll=0;filters=filters.includes(v)?filters.filter(t=>t!==v):[v];break
 case 'slide':slide=+v;break
 case 'open':origin=page;id=+v;slide=0;return render('deck')
 case 'pass':case 'like':case 'star':
 if(page==='person'){
 if(a!=='pass'&&!s.likes.includes(person))s.likes.push(person)
 if(person===0&&a!=='pass')overlay='match'
 s.seen.push(person)
 const order=attendeeOrder()
 const next=order.find(i=>!s.seen.includes(i))
 if(next===undefined)return render('done')
 person=next
 }else if(a==='pass'){const list=visibleEvents();const next=list.slice(list.indexOf(id)+1).find(i=>!plans.includes(i));if(next==null)return render('home');id=next;slide=0}
 else if(plans.includes(id))return render('inbox')
 else if(plans.length>=2)overlay='limit'
 else{s.star=a==='star';plans.push(id);return render('success')}
 break
 case 'plan':if(page!=='deck')origin=page;current=id=+v;if(sessions[id].stage)return render('chat')
 overlay='unlock';break
 case 'unlockNow':id=current;sessions[id].stage=1;slide=3;return render('deck')
 case 'arrival':current=id;overlay='arrival';break
 case 'checkin':sort='All';id=current;sessions[id].stage=2;return render('attendees')
 case 'attendees':case 'album':
 if(s.stage<2)return act('arrival')
 return render(a)
 case 'person':s.seen=[];person=+v;return render('person')
 case 'sort':sort=v;break
 case 'zoom':overlay=v;break
 case 'rate':case 'info':overlay=a;break
 case 'rating':s[old==='rate'?'rating':'hostRating']=+v;overlay=old==='rate'?'hostRate':'share';break
 case 'swipe':s.seen=[];person=attendeeOrder()[0];return render('person')
 case 'dm':id=+v;return render('dm')
 case 'close':break
 default:return render(a)
 }
 render()
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
function motion(el,frames,duration=230){
 if(!el||reduced.matches)return Promise.resolve()
 return el.animate(frames,{duration,easing:'cubic-bezier(.2,.8,.25,1)'}).finished.catch(()=>{})
}
function toast(text){
 root.querySelector('.toast')?.remove()
 const el=document.createElement('div')
 el.className='toast';el.role='status';el.textContent=text;root.append(el)
 setTimeout(()=>el.remove(),1700)
}
function message(text,mine){
 const list=root.querySelector('article')
 const bubble=document.createElement('p')
 bubble.textContent=text
 if(mine)bubble.className='mine'
 list.append(bubble)
 list.scrollTop=list.scrollHeight
 motion(bubble,[{opacity:0,transform:'translateY(12px) scale(.93)'},{opacity:1,transform:'none'}])
}
root.onsubmit=e=>{
 e.preventDefault()
 const form=e.target
 if(form.id==='create'){
 const data=new FormData(form),kind=data.get('kind')
 const name=data.get('event').trim(),venue=data.get('venue').trim()
 if(!name||!venue)return toast('Enter an event name and venue')
 const time=new Date(data.get('time')).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})
 events.push([escapeText(name),kind,events.find(ev=>ev[1]===kind)[2],time,1,escapeText(venue),true])
 sessions.push(makeSession());act('clear');render('home')
 root.querySelector('article').scrollTop=1e5
 return toast('Demo event created')
 }
 const input=form.querySelector('input'),text=input.value.trim()
 if(!text)return
 const s=sessions[id],channel=page
 s.messages.push({page,text})
 message(text,true);input.placeholder='Type a message';input.value='';input.focus()
 if(s.messages.filter(m=>m.page===channel).length===1){
 const reply=page==='dm'?'Hey! So glad we matched. What was your favorite part?':'Welcome! I’ll be near the entrance. Come say hi 👋'
 setTimeout(()=>{
 s.messages.push({page:channel,text:reply,reply:true})
 if(channel===page&&s===sessions[id]&&!overlay)message(reply,false)
 },1050)
 }
}
let drag,blockClick=false,busy=false
function swipeAction(x,y){
 if(y < -65 && -y>Math.abs(x))return 'star'
 if(Math.abs(x)>root.clientWidth*.19)return x>0?'like':'pass'
}
root.onpointerdown=e=>{
 blockClick=false
 if(busy||overlay||e.button!==0||e.target.closest('button,input,select'))return
 const hero=e.target.closest('.hero')
 if(!hero||!root.querySelector('.actions'))return
 hero.setPointerCapture(e.pointerId)
 drag={hero,x:e.clientX,y:e.clientY,pointer:e.pointerId}
}
root.onpointermove=e=>{
 if(!drag||drag.pointer!==e.pointerId)return
 const {hero,x,y}=drag,dx=e.clientX-x,dy=e.clientY-y
 if(Math.hypot(dx,dy)<6&&!blockClick)return
 blockClick=true
 const action=swipeAction(dx,dy)
 hero.style.transform='translate('+dx+'px,'+dy+'px) rotate('+dx/22+'deg)'
 hero.dataset.hint=action==='like'?(page==='person'?'LIKE':'JOIN'):action==='pass'?'PASS':action?'SUPER LIKE':''
 root.querySelectorAll('.actions button').forEach(b=>b.classList.toggle('ready',b.dataset.action===action))
}
function release(e){
 if(!drag||drag.pointer!==e.pointerId)return
 const {hero,x,y}=drag
 drag=null
 const action=e.type==='pointerup'&&swipeAction(e.clientX-x,e.clientY-y)
 if(action)return decide(action)
 const transform=hero.style.transform
 hero.style.transform='';delete hero.dataset.hint
 root.querySelectorAll('.ready').forEach(el=>el.classList.remove('ready'))
 if(transform)motion(hero,[{transform},{transform:'scale(1.012)'},{transform:'none'}],300)
}
root.onpointerup=release
root.onpointercancel=release
async function decide(action){
 const hero=root.querySelector('.hero')
 if(busy||!hero||!root.querySelector('.actions')||overlay)return
 busy=true
 const dir=action==='like'?1:-1
 const target=action==='star'?'translateY(-125%)':'translateX('+dir*135+'%) rotate('+dir*18+'deg)'
 await motion(hero,[{transform:hero.style.transform||'none'},{transform:target}],215)
 if(hero.isConnected)act(action)
 busy=false
 if(page==='person'&&!overlay&&action!=='pass')toast(action==='star'?'Super like sent':'Like sent')
}
function dispatch(action){
 if(busy)return
 if(action==='reply'){
 const field=root.querySelector('form input')
 field.placeholder='Your answer…';field.focus()
 return
 }
 if(['pass','like','star'].includes(action))return decide(action)
 if(action==='verify'||action==='hostCheck'){
 busy=true
 const b=root.querySelector('[data-action="'+action+'"]')
 b.textContent='Verifying…';b.classList.add('pulse')
 setTimeout(()=>{busy=false;act(action);toast(action==='verify'?'Photo verified':'Demo host verified')},reduced.matches?0:700)
 return
 }
 if(action.startsWith('slide:')){
 slide=Number(action.split(':')[1])
 render()
 motion(root.querySelector('.hero img'),[{opacity:.5,transform:'scale(1.04)'},{opacity:1,transform:'none'}])
 return
 }
 const list=root.querySelector('article'),offset=list?.scrollTop||0
 const before=page,wasOpen=overlay
 act(action)
 if(before===page&&(overlay||wasOpen||action.startsWith('toggle:')||action.startsWith('intent:')))root.querySelector('article')?.scrollTo(0,offset)
 if(action.startsWith('filter:')||action.startsWith('sort:')){
 root.querySelectorAll('.tile').forEach((el,i)=>{if(i<6&&!reduced.matches)el.animate([{opacity:.45,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:190,delay:i*24,fill:'backwards'})})
 }
 if(action==='leave')toast('RSVP canceled')
 if(action==='checkin')toast('Checked in')
 if(action==='apply'&&page==='home')toast(visibleEvents().length+' events found')
}
root.onclick=e=>{
 if(blockClick&&e.detail){blockClick=false;return}
 if(e.target.matches('aside'))return dispatch('close')
 const b=e.target.closest('[data-action]')
 if(b)return dispatch(b.dataset.action)
 const hero=e.target.closest('.hero')
 if(hero&&page==='deck'){
 const r=hero.getBoundingClientRect()
 dispatch('slide:'+((slide+(e.clientX-r.left<r.width/2?3:1))%4))
 }
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
 const back=root.querySelector('header button')
 if(overlay)dispatch('close')
 else if(back)dispatch(back.dataset.action)
 return
 }
 if(overlay&&root.querySelector('.photoNav')&&['ArrowLeft','ArrowRight'].includes(e.key)){
 root.querySelectorAll('.photoNav button')[e.key==='ArrowLeft'?0:1].click()
 return
 }
 if(overlay||e.target.matches('input,select,button'))return
 if(['ArrowLeft','ArrowRight','ArrowUp'].includes(e.key)&&root.querySelector('.actions')){
 e.preventDefault()
 dispatch({ArrowLeft:'pass',ArrowRight:'like',ArrowUp:'star'}[e.key])
 }
 if(e.key===' '&&page==='deck'){e.preventDefault();dispatch('slide:'+((slide+1)%4))}
})
render('intro')
// A downward pull dismisses a sheet. Horizontal flicks browse the album.
let pull
root.addEventListener('pointerdown',e=>{
 if(e.target.closest('button,input'))return
 const sheet=e.target.closest('.sheet>div')
 const photo=e.target.closest('aside>div>img')
 if(!sheet&&!(photo&&root.querySelector('.photoNav')))return
 const item=sheet||photo
 item.setPointerCapture(e.pointerId)
 pull={item,x:e.clientX,y:e.clientY,sheet}
})
root.addEventListener('pointermove',e=>{
 if(!pull)return
 const {item,sheet,x,y}=pull
 item.style.translate=sheet?'0 '+Math.max(0,e.clientY-y)+'px':(e.clientX-x)+'px 0'
})
function settle(e){
 if(!pull)return
 const {item,x,y,sheet}=pull
 pull=null
 const distance=sheet?e.clientY-y:e.clientX-x
 if(e.type==='pointerup'&&(sheet?distance>65:Math.abs(distance)>50)){
 if(sheet)dispatch('close')
 else root.querySelectorAll('.photoNav button')[distance>0?0:1].click()
 }else{
 const translate=item.style.translate
 item.style.translate=''
 motion(item,[{translate},{translate:'0 0'}])
 }
}
root.addEventListener('pointerup',settle)
root.addEventListener('pointercancel',settle)
