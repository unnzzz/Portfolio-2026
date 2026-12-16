// Positions are percentages of the recording's phone viewport.
const interests = [
 ['Gaming',73,73,37,98,61,'M4 19Q1 18 3 8Q3 5 7 5H17Q21 5 21 10Q24 23 17 18L15 16H9Q6 20 4 19ZM6 11H10M8 9V13M15 11h.1M18 9h.1'],
 ['Relaxing',89,50,25,72,33,'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M7 9q1.5 2 3 0m4 0q1.5 2 3 0M8 14q4 4 8 0'],
 ['Music',80,18,31,58,16,'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M15 5q4 2 4 7M5 12q0 5 4 7'],
 ['Arts',24,21,30,6,24,'M7 14 18 3Q22 2 21 6L10 17ZM12 10l3 3M7 14Q2 14 3 19L2 21Q11 22 10 17'],
 ['Photography',14,39,32,9,54,'M4 6H7L9 3H15L17 6H20Q22 6 22 9V19Q22 21 20 21H4Q2 21 2 19V8Q2 6 4 6ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0'],
 ['Thrifting',63,31,22,25,35,'M5 6H19Q21 6 21 9L22 19Q22 22 19 22H5Q2 22 2 19L3 9Q3 6 5 6ZM8 9V6a4 4 0 0 1 8 0V9'],
 ['Reading',6,63,31,36,77,'M12 7Q10 3 3 5Q2 5 2 7V19Q10 18 12 22Q14 18 22 19V7Q22 4 19 5Q14 4 12 7V22'],
 ['Travel',33,84,25,72,85,'M3 8Q8 0 16 4Q24 8 20 17ZM9 11Q13 3 16 4Q20 6 16 15M12 13L7 22M2 22H22']
]
const logo = () => `<svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="white" stroke-width="8">
 <g transform="rotate(-30 50 50)"><circle cx="37" cy="50" r="25"/><circle cx="63" cy="50" r="25"/></g>
 <path fill="white" stroke="none" d="M24 8Q26 20 37 21Q26 23 24 34Q22 23 11 21Q22 20 24 8Z"/></svg>`
function opening(){
 return `<div class="rings">${Array.from({length:9},(_,i)=>`<i style="width:${67+i*21}%"></i>`).join('')}</div>
 <div class="seal">${logo(true)}</div>
 ${interests.map(([name,x,y,w,u,v,path],i)=>`<button data-action="focus:${i}" aria-label="${name}" class="orb" style="--x:${x}%;--y:${y}%;--w:${w}%;--u:${u}%;--v:${v}%"><svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg></button>`).join('')}
 <button class="finalSeal" data-action="reset" aria-label="Replay intro">${logo(false)}</button>
 <div class="caption"></div><button class="explore" data-action="gate">Explore Circles</button>`
}
let animationTimer
function startIntro(){
 const scene=root.querySelector('.intro')
 const orbs=[...scene.querySelectorAll('.orb')]
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){scene.classList.add('playing');focusInterest(orbs.length);return}
 animationTimer=setTimeout(()=>{
  scene.classList.add('spread')
  animationTimer=setTimeout(()=>focusInterest(0),950)
 },950)
}
function focusInterest(i,manual=false){
 clearTimeout(animationTimer)
 const scene=root.querySelector('.intro')
 scene.classList.add('playing')
 const orbs=[...scene.querySelectorAll('.orb')]
 orbs.forEach((orb,n)=>{
  orb.classList.toggle('past',n<i)
  orb.classList.toggle('chosen',n===i)
  orb.disabled=n<i
 })
 const end=i===orbs.length
 scene.classList.toggle('end',end)
 scene.querySelector('.caption').textContent=end?'Swiping right on moments':interests[i][0]
 if(!end) animationTimer=setTimeout(()=>focusInterest(manual?orbs.length:i+1),manual?1150:520)
}
function verification(){
 return `${statusBar}
 <div class="wordmark"><img src="../../assets/img/logos/tinder.svg" alt="">tinder</div>
 <div class="verificationArt"><img src="photos/liv.webp" alt=""><img src="photos/liv.webp" alt=""></div>
 <h1>Get Photo Verified to<br>Access Tinder Circles<br>Events</h1>
 <button class="getVerified" data-action="verify">Get Verified</button>
 <footer><button data-action="reset">↻ Replay intro</button></footer>`
}
