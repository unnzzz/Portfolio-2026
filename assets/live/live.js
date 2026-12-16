/* Live features for the portfolio: anonymous visit counts, the contact form, slate signatures, ideas and votes,
   and the shared whiteboard. Talks to a Supabase project over its REST API (no library needed).
   Author: Unnati Bukhariya · Created: 2026-12-15 · Last updated: 2026-12-15 (v134)
   Change history:
     2026-12-15 (v134): analytics events (projects, sections, room clicks, tour stops, extras, songs, links, time on site).
     2026-12-15 (v129): visits use the column is_return (renamed from returning); works with Supabase's new
                        publishable keys (sent in the apikey header only) as well as legacy anon keys.
     2026-12-15 (v122): first version. Works on the GitHub Pages site once assets/live/config.js has the project's
                        URL and public key. Inside the Claude artifact, other sites can't be reached, so these features
                        stay quiet there (ideas fall back to the artifact's own storage).
*/
(()=>{
const CFG=window.UB_LIVE||{};const ON=!!(CFG.url&&CFG.key);
/* new publishable keys (sb_publishable_...) go in the apikey header only; legacy anon keys (eyJ...) also as a bearer token */
const H=(x={})=>({apikey:CFG.key,...(/^eyJ/.test(CFG.key||'')?{Authorization:'Bearer '+CFG.key}:{}),'Content-Type':'application/json',...x});
const rid=()=>([1e7]+-1e3+-4e3+-8e3+-1e11).replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16));
let VID='',RET=false;try{VID=localStorage.getItem('ub-vid')||'';RET=!!VID;if(!VID){VID=rid();localStorage.setItem('ub-vid',VID)}}catch(e){VID=rid()}
const add=(table,row)=>ON?fetch(`${CFG.url}/rest/v1/${table}`,{method:'POST',headers:H({Prefer:'return=minimal'}),body:JSON.stringify({vid:VID,...row})}).then(r=>{if(!r.ok)throw new Error(r.status);return true}):Promise.reject(new Error('off'));
const get=(table,q)=>ON?fetch(`${CFG.url}/rest/v1/${table}?${q}`,{headers:H()}).then(r=>r.ok?r.json():Promise.reject(new Error(r.status))):Promise.reject(new Error('off'));
const rpc=(fn,args)=>ON?fetch(`${CFG.url}/rest/v1/rpc/${fn}`,{method:'POST',headers:H(),body:JSON.stringify(args)}).then(r=>{if(!r.ok)throw new Error(r.status)}):Promise.reject(new Error('off'));
const vote=(idea,on)=>on?fetch(`${CFG.url}/rest/v1/votes`,{method:'POST',headers:H({Prefer:'return=minimal,resolution=ignore-duplicates'}),body:JSON.stringify({idea:String(idea),voter:VID})}):rpc('unvote',{p_idea:String(idea),p_voter:VID});
/* email: messages also go to Unnati's inbox through FormSubmit (the first message triggers a one-time activation email) */
const mail=(subject,fields)=>CFG.email?fetch(`https://formsubmit.co/ajax/${CFG.mailTo||CFG.email}`,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({_subject:subject,_template:'table',_captcha:'false',...fields})}).then(r=>r.ok):Promise.resolve(false);
/* (v134) analytics events: queued and sent in small batches; a final batch goes out when the visitor leaves */
const Q=[];let qt=0;const T0=Date.now();
const flush=(leaving)=>{if(!ON||!Q.length)return;const rows=Q.splice(0,Q.length);try{fetch(`${CFG.url}/rest/v1/events`,{method:'POST',keepalive:!!leaving,headers:H({Prefer:'return=minimal'}),body:JSON.stringify(rows)}).catch(()=>{})}catch(e){}};
const track=(kind,target,extra)=>{if(!ON||/[?&](shot|phone|embed)\b/.test(location.search))return;Q.push({vid:VID,kind:String(kind).slice(0,30),target:target==null?null:String(target).slice(0,160),extra:extra==null?null:String(extra).slice(0,300)});clearTimeout(qt);qt=setTimeout(flush,4000);if(Q.length>=20)flush()};
let left=false;const leave=()=>{if(left)return;left=true;track('leave',location.pathname.split('/').pop()||'index.html',Math.round((Date.now()-T0)/1000));flush(true)};
addEventListener('pagehide',leave);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flush(true)});
/* links that leave the site */
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="http"]');if(!a)return;try{const u=new URL(a.href);if(u.host!==location.host)track('link',u.host+u.pathname,(a.textContent||'').trim().slice(0,60))}catch(err){}},true);
/* extras and notebooks opened */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-ubx],[data-notebook]');if(b)track('open',b.dataset.ubx||('notebook:'+b.dataset.notebook))},true);
window.UBLIVE={on:ON,vid:VID,add,get,vote,mail,track};

/* one anonymous visit per page load: no IP, no name, just a random browser id and coarse details */
if(ON&&!/[?&](shot|phone)\b/.test(location.search)){const ua=navigator.userAgent;
 const device=(/iPad|Tablet/.test(ua)?'Tablet':/Mobi|Android|iPhone/.test(ua)?'Phone':'Computer')+' · '+(/Edg\//.test(ua)?'Edge':/Chrome\//.test(ua)?'Chrome':/Firefox\//.test(ua)?'Firefox':/Safari\//.test(ua)?'Safari':'Other');
 let ref='';try{ref=document.referrer&&new URL(document.referrer).host!==location.host?new URL(document.referrer).host:''}catch(e){}
 add('visits',{page:location.pathname.split('/').pop()||'index.html',ref,lang:navigator.language||'',tz:Intl.DateTimeFormat().resolvedOptions().timeZone||'',device,screen:`${screen.width}x${screen.height}`,is_return:RET}).catch(()=>{})}

/* the contact form on the last stop */
document.addEventListener('submit',async e=>{const f=e.target.closest('#contactForm');if(!f)return;e.preventDefault();
 const n=f.querySelector('.cf-note'),b=f.querySelector('button[type=submit]');const name=f.name.value.trim(),email=f.email.value.trim(),body=f.body.value.trim();
 if(f.hp&&f.hp.value)return;if(!body){n.textContent='Write a message first.';return}
 b.disabled=true;n.textContent='Sending…';
 const [s1,s2]=await Promise.allSettled([add('messages',{kind:'contact',name,email,body}),mail('New message from your portfolio'+(name?' · '+name:''),{name:name||'(no name)',email:email||'(no email)',message:body})]);
 const ok=(s1.status==='fulfilled')||(s2.status==='fulfilled'&&s2.value);
 if(ok){f.reset();n.textContent='Sent! Thank you, I’ll write back soon.'}else{n.innerHTML=`Couldn’t send it from here. Email me instead: <a href="mailto:${CFG.email}">${CFG.email}</a>`}b.disabled=false});
})();
