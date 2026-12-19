const $=id=>document.getElementById(id),tabs=['All Work','Professional','Individual','Team Projects','Academic'],keys=['all','professional','individual','team','academic']
const projects=[
 ['Maya',1,'Tuesday Labs / Humanoid robotics','dance','At Tuesday Labs, I trained Maya, a Unitree G1 humanoid, to perform Bharatanatyam.','Motion imitation','I worked on multi-camera motion capture and reward tuning. We built a converter from Teslasuit CSV files for GMR retargeting and co-trained the dance policy.','Road navigation','I built a two-lane traffic simulation and tested PPO navigation over an existing walking controller. Maya started across and retreated in both simulation and physical trials.','India’s Got Latent','I collected motion data and trained stage sequences over 20 days. I operated the robot from the audience and shaped prompts for spoken responses.'],
 ['Fish Rover',1,'Fusion 360 / YOLO','fpreview','A fish steered our rover by swimming to different positions in its tank.','My contribution','I designed the rover assembly in Fusion 360 and trained YOLO to locate the fish in the camera feed.','Hardware integration','A Raspberry Pi 5 used the fish’s position to steer the rover. The footage shows the chassis driving indoors.','About this model','A reconstruction from the saved Fusion display geometry. Corner modules were mirrored from one mount. The layout is approximate.'],
 ['Planetary Gearbox',2,'3D printing','gears','I designed and printed a planetary gearbox to explore how humanoid actuators trade speed for torque.','What I tested','I turned the printed mechanism by hand to observe how the planets move inside the ring. I didn’t measure torque or efficiency.','About this model','The CAD study includes a motor housing. Motion illustrates the planets rolling inside a fixed ring. The hand test shows the separate printed mechanism.'],
 ['Drone Designs',2,'Fusion 360','drone0','Two quadcopter studies in Fusion 360. Switch models to inspect their different structures.','FPV concept','I modeled the aircraft layout, including the frame, propellers and component placement. This design stayed in CAD.','Four-arm frame','I designed and 3D-printed this separate frame. The viewer shows the CAD geometry.'],
 ['Teslasuit Music Feel',2,'Haptics','sound','I mapped low, mid and high frequency bands to haptic feedback on a Teslasuit to explore extended reality (XR).','Wear test','I wore the suit and felt the feedback. The recording shows the app in simulation mode.'],
 ['Rhythm AI',3,'Voice workflows and shared memory','wave','I built workflows for a voice assistant with three roles. Kripa supported reflective conversations in Hinglish, Neev helped plan tasks and Lavish handled analysis.','My contribution','I built backend workflows in n8n and worked on shared retrieval with Pinecone and voice retries with ElevenLabs.','What we learned','All three roles ran in the demo, but context didn’t transfer reliably between them.'],
 ['Traffic Guard',3,'Traffic reporting and evidence review','traffic','I co-built a working prototype for a Delhi traffic department hackathon that was later cancelled.','Reporting workflow','A person could submit evidence and track a report. Reviewers could inspect the vehicle details and update the case status.'],
 ['Loopy',3,'A planning tool for creators.','loopy','Loopy is an ongoing two-person project helping creators plan content, learn from performance and connect with brands. We’re building the MVP.'],
 ['NASA OMNI',4,'Geomagnetic forecasting','series','Our team investigated whether adding solar-wind observations to past Dst values improved one-hour forecasts.','Team results','Using 8,705 shared test hours from 2019, we reported a drop in RMSE from 2.73 to 2.55 nT. A persistence baseline scored 2.92 nT.','Scope','This was a historical analysis of public data. The forecasts assumed inputs were available in time.'],
 ['DashDukaan',4,'Exploratory data analysis','bars','Our team studied how often orders met a ten-minute delivery promise.','Data preparation','We removed 103 repeated rows from 7,382 raw records, leaving 7,279 orders. Five placeholder timestamps were excluded from time-based analyses.','Team results','Our project reported 72.2% on-time delivery.'],
 ['Telecom Churn',4,'Logistic regression','curve','An academic study of customer churn using exploratory data analysis and logistic regression.','Method','The notebook covers cleaning customer records, exploring the data and modeling whether customers leave.'],
 ['AstraZeneca',4,'Trial site scoring','dots','An academic case study on how to prioritize clinical trial sites.','Method','The R analysis explores scoring sites and classifying risk. The case describes 200 sites and 3,000 patients.']
]
const num=i=>String(i+1).padStart(2,'0')
const line=(pts,c='#ff5917',w=2)=>'<polyline fill="none" stroke="'+c+'" stroke-width="'+w+'" points="'+pts.join(' ')+'"/>'
const graphics=new Map()
function graphic(kind){
 if(!graphics.has(kind))graphics.set(kind,makeGraphic(kind))
 return graphics.get(kind)
}
function makeGraphic(kind){
 let s='',plot=['bars','curve','dots','series'].includes(kind)
 if(plot){
  let pts=[]
  for(let i=0;i<100;i++){
   let x=i*4,y=53+11*Math.sin(i*.7)+10*Math.sin(i*.18)+8*Math.sin(i*2.8)+8*Math.cos(i*1.3)-27*Math.pow(Math.max(0,Math.sin(i*.38)),16)
   if(kind==='curve')y=92-84/(1+Math.exp(-(i-49)/7))
   pts.push(x+','+y)
   if(kind==='dots'&&i%2===0)s+='<circle fill="#ff5917" r="3" cx="'+x+'" cy="'+(82-i*.64+12*Math.sin(i*2.4)+8*Math.cos(i*.73))+'"/>'
   if(kind==='bars'&&i%5===0){let h=85*Math.exp(-(((i-44)/22)**2))+5*Math.abs(Math.sin(i));s+='<rect fill="#ff5917" x="'+x+'" y="'+(97-h)+'" width="16" height="'+h+'"/>'}
  }
  if(!s)s=line(pts)
 }else if(kind==='wave'){
  for(let i=0;i<38;i++)s+=line(Array.from({length:201},(_,j)=>[j*2,115+Math.sin(j*.056+i*.065)*Math.sin(j*.0157)*(42+i*.86)]),i<18?'#ebdcc4':'#ff580d',.55)
 }else if(kind==='sound'){
  s='<path stroke="#fff5e4" fill="none" d="M190 45q-10-32 10-32t10 32l26 13 15 79-9 2-16-53-4 43-7 100h-10l-5-85-5 85h-10l-7-100-4-43-16 53-9-2 15-79z"/>'
  for(let x=10;x<400;x+=5){let h=5+Math.abs(Math.cos(x*.05)*Math.sin(x*1.7))*Math.sin(x*.00785)*58;s+=line([[x,120-h],[x,120+h]],'#ff540c',2)}
 }else if(kind==='traffic'){for(let i=-6;i<=6;i++)s+=line([[200+i*10,30],[200+i*68,230]],i===0?'#ff5312':'#a7a298',1.4)}
 else s='<text x="200" y="134" text-anchor="middle" fill="#fff4e6" font-size="64" font-weight="bold">Loopy<tspan fill="#ff510e">.</tspan></text>'
 return '<svg aria-hidden="true" viewBox="0 0 400 '+(plot?100:240)+'">'+s+'</svg>'
}
const evidence={"1": [["rover-alternate.webp", "Fish Rover \u00b7 CAD reconstruction"]], "2": [["gearbox-alternate.webp", "Planetary assembly \u00b7 CAD view"]], "3": [["fpv-alternate.webp", "FPV design \u00b7 CAD only"], ["frame-alternate.webp", "Four-arm frame \u00b7 CAD view"]], "4": [["SIMULATION-body-map.mp4", "Body map \u00b7 Simulation mode, silent"]], "5": [["workflow-152126.png", "Team workflow \u00b7 Branching logic"], ["workflow-152055.png", "Team workflow \u00b7 Connected tools"], ["workflow-121031.png", "Team workflow \u00b7 Agent detail"]], "6": [["analytics-only.png", "Prototype dashboard \u00b7 Sample data"]], "8": [["OMNI-4.png", "Team notebook \u00b7 Forecast comparison"], ["OMNI-0.png", "Team notebook \u00b7 Time series"], ["OMNI-1.png", "Team notebook \u00b7 Calendar patterns"], ["OMNI-2.png", "Team notebook \u00b7 Autocorrelation"], ["OMNI-3.png", "Team notebook \u00b7 Model diagnostics"]], "9": [["DashDukaan-21.png", "Team presentation \u00b7 Delivery delays"], ["DashDukaan-15.png", "Team presentation \u00b7 Order values"]]}
evidence[1]=[['drive.mp4','Physical rover · Indoor driving demonstration'],...evidence[1],['fish-art.webp','Fish Rover · Concept illustration']]
evidence[1].splice(0,0,['rover-walkaround.mp4','Chassis and tank support · Walkaround'])
evidence[2].push(...[1,2,3].map(n=>['hand-test-'+n+'.webp','Printed gearbox · Hand test, frame '+n]))
evidence[5].unshift(...['The problem','How the agents work','Privacy and safeguards'].map((label,n)=>['team-graphic-'+(n+1)+'.webp','Rhythm AI · '+label]))
const mediaLabels={1:['Walkaround','Drive test','CAD','Illustration'],2:['Assembly','Start','Mid-turn','End'],3:['FPV concept','Four-arm frame'],5:['Concept','Agents','Safeguards','Routing','Tools','Agent logic'],8:['Forecast','Time series','Calendar','Correlation','Diagnostics'],9:['Delays','Order values']}
function evidenceView(i){
 const items=evidence[i]
 if(!items)return ''
 return '<figure class="evidence">'+(items.length>1?'<div class="switches">'+items.map((a,n)=>'<button type="button" aria-label="'+a[1]+'" aria-pressed="'+(n===0)+'">'+(mediaLabels[i]?.[n]||n+1)+'</button>').join('')+'</div>':'')+'<div class="econtent"></div></figure>'
}
// Sample each original sprite cell at its centre to discard the checkerboard and JPEG edge noise.
const cupid=new Image()
cupid.onload=()=>{
 const canvas=document.createElement('canvas')
 canvas.width=30;canvas.height=34
 const ctx=canvas.getContext('2d')
 ctx.imageSmoothingEnabled=false
 ctx.drawImage(cupid,396,64,242,274,0,0,30,34)
 const frame=ctx.getImageData(0,0,30,34),pixels=frame.data
 for(let i=0;i<pixels.length;i+=4){
  const r=pixels[i],g=pixels[i+1],b=pixels[i+2]
  if(Math.min(r,g,b)>145 && Math.max(r,g,b)-Math.min(r,g,b)<30)pixels[i+3]=0
 }
 ctx.putImageData(frame,0,0)
 document.documentElement.style.setProperty('--cupid','url('+canvas.toDataURL()+')')
}
cupid.src='media/rhythm-cupid.webp'
const mayaReel=[
 ['media/move.mp4','Upright landing'],
 ['media/retargeting.mp4','Motion retargeting'],
 ['media/stage.mp4','Stage rehearsal'],
 ['media/maya-comparison.mp4','Sim vs. real']
]
function art(i){
 if(i===5)return '<div class="art brand rhythm"><i aria-hidden="true"></i><span role="img" aria-label="Rhythm AI pixel Cupid"></span></div>'
 if(i===7)return '<div class="art brand loopy"><img src="media/loopy-mark.svg" alt="Loopy"></div>'
 const k=projects[i][3],motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
 if(i===0)return '<div class="art reel"><video muted playsinline preload="metadata" poster="flip.jpg" '+(motion?'data-reel="0" src="'+mayaReel[0][0]+'"':'')+'></video><span class="shot">'+(motion?'01 / 04 · Upright landing':'Motion training')+'</span></div>'
 let media=i<4?'<img alt="" src="'+k+(i===0||i===2?'.jpg':'.png')+'">':graphic(k)
 if(i===1)media='<video muted playsinline loop preload="metadata" poster="fpreview.png" src="media/rover-walkaround.mp4#t=0.2"></video>'
 if(i===1&&!motion)media='<img alt="Fish Rover assembly" src="rover-start.webp">'
 if(i===2&&motion)media='<video muted preload="none" playsinline loop poster="'+k+'.jpg" src="'+k+'.mp4"></video>'
 return '<div class="art '+(i===0?'dance':i===1||i===3?'cad':i>=8?'chart':'')+'">'+media+'</div>'
}
function btn(i,body,cls=''){return '<button class="'+cls+'" data-id="'+i+'">'+body+'</button>'}
function feature(i,team=false){return '<span class="num">'+(team?'01 / VOICE AI':num(i)+' / 12')+'</span>'+art(i)+'<span class="overlay"><b>'+projects[i][0]+'</b><small>'+projects[i][2]+'</small></span>'}
const content=$('content'),detail=$('detail')
let cleanup=()=>{},selected=0
function nextShot(v){
 const n=(Number(v.dataset.reel)+1)%mayaReel.length
 v.dataset.reel=n
 v.nextElementSibling.textContent=num(n)+' / 04 · '+mayaReel[n][1]
 v.removeAttribute('poster')
 v.src=mayaReel[n][0]
 syncPreview(v)
}
function syncPreview(v){
 if(v.hasAttribute('data-reel')){
  v.onended=()=>nextShot(v)
  v.ontimeupdate=()=>{if(v.currentTime>=5.5&&!v.paused)nextShot(v)}
 }
 if(!v.isConnected||document.hidden||detail.open||!v.inView||!v.hasAttribute('src'))v.pause()
 else v.play().catch(()=>{})
}
const watch=new IntersectionObserver(entries=>{
 for(const {target:v,isIntersecting} of entries){
  if(!v.isConnected)continue
  v.inView=isIntersecting;syncPreview(v)
 }
})
function previews(){
 watch.disconnect()
 content.querySelectorAll('video').forEach(v=>watch.observe(v))
}
document.addEventListener('visibilitychange',()=>content.querySelectorAll('video').forEach(syncPreview))
let grid=false;const layout=$('layout');layout.querySelectorAll("button").forEach((b,j)=>b.onclick=()=>{grid=!!j;render()})
function render(){
 let cat=Math.max(0,keys.indexOf(location.hash.slice(1)))
 $('filters').innerHTML=tabs.map((t,i)=>'<button data-tab="'+i+'" aria-pressed="'+(i===cat)+'">'+t+'</button>').join('')
 let list=projects.map((p,i)=>i).filter(i=>!cat||projects[i][1]===cat)
 content.replaceChildren()
 $('featured').hidden=!!cat;layout.querySelectorAll("button").forEach((b,j)=>b.setAttribute("aria-pressed",grid===!!j));
 if(grid)content.innerHTML='<div class="tiles">'+list.map(i=>btn(i,art(i)+'<b>'+projects[i][0]+' ↗</b><small>'+projects[i][2]+'</small>')).join('')+'</div>';else if(!cat){
  content.innerHTML='<div class="split">'+btn(selected,feature(selected),'preview')+'<div class="index">'+list.map(i=>btn(i,'<span>'+num(i)+'</span><strong>'+projects[i][0]+'</strong>',i===selected?'active':'')).join('')+'</div></div>'
  const preview=content.querySelector('.preview')
  content.querySelectorAll('.index button').forEach((el,i)=>{
   function choose(){if(selected===i||detail.open)return;selected=i;preview.dataset.id=i;preview.innerHTML=feature(i);previews();content.querySelector('.active').classList.remove('active');el.classList.add('active');if(!matchMedia('(prefers-reduced-motion: reduce)').matches)preview.animate([{opacity:.62},{opacity:1}],{duration:280})}
   el.onfocus=choose;el.onpointerenter=e=>{if(e.pointerType==='mouse')choose()}
  })
 }else if(cat<=2)content.innerHTML='<div class="gallery '+(cat===2?'three':'')+'">'+list.map(i=>btn(i,art(i)+'<div class="caption"><b>'+projects[i][0]+'</b></div><small>'+(i===0?'Motion imitation / Road navigation / Stage operation':cat===2?projects[i][2].toUpperCase():projects[i][2])+'</small>')).join('')+'</div>'
 else if(cat===3)content.innerHTML='<div class="team">'+btn(5,feature(5,true),'preview')+'<aside>'+[6,7].map(i=>btn(i,'<small>'+(i===6?'02 / HACKATHON':'03 / ONGOING <em>●</em>')+'</small><b>'+(i===7?'<img class="loopy-inline" src="media/loopy-mark.svg" alt="Loopy">':projects[i][0])+'</b><small>'+projects[i][2]+'</small>')).join('')+'</aside></div>'
 else content.innerHTML='<div class="stats">'+list.map((i,j)=>btn(i,'<span>'+num(j)+'</span><strong>'+projects[i][0]+'</strong><div class="descriptor">'+projects[i][2]+'</div>'+graphic(projects[i][3]))).join('')+'</div>'
 previews()
}
function openProject(i){
 let [title,cat,desc,k,intro,...sections]=projects[i]
 $('section').textContent=tabs[cat]+' / '+num(i)
 const options=[null,[['rover','Rover']], [['gearbox','3D model'],['gears','Hand test']], [['fpv','FPV concept'],['frame','Printed frame']]][i]
 let copy='<h2 id="projectName">'+title+'</h2><p>'+intro+'</p>'
 for(let j=0;j<sections.length;j+=2)copy+='<h3>'+sections[j]+'</h3><p>'+sections[j+1]+'</p>'
 if(i===0)copy+='<a href="maya.html">Read the Maya case study</a><a href="index.html#studio">Run simulation ↗</a><a href="index.html#reality">Watch footage ↗</a>'
 if(i===5)copy+='<a href="https://github.com/svayyyam/rhythm-ai" target="_blank" rel="noopener">Project repository ↗</a>'
 if(i===1)copy='<img class="fish-mark" src="media/fish-art.webp" alt="Fish Rover illustration">'+copy; if(i===1)copy+='<a href="about.html#vision">Drive with a virtual fish ↗</a>';if(i===1)copy+='<a href="https://www.instagram.com/reel/DbLjBPeKOff/" target="_blank" rel="noopener">Team reel ↗</a>'
 let visual=i===0?'<video class="media" controls muted playsinline loop poster="dance.jpg" src="dance.mp4"></video>':art(i)+(cat===4?'<small>Illustrative graphic · Academic case study</small>':'')
 if(i>=4&&evidence[i])visual=evidenceView(i)
 if(i===5)copy='<div class="rhythm-mini" role="img" aria-label="Rhythm AI Cupid"></div>'+copy
 if(options)visual=(i===1?evidenceView(i)+'<h3>Explore the chassis in 3D</h3>':'')+'<div class="tabs"></div><div class="viewer"></div>'
 $('inside').innerHTML='<div class="details"><div>'+visual+(options&&i!==1?evidenceView(i):'')+'</div><article>'+copy+'</article></div>'
 content.querySelectorAll('video').forEach(v=>v.pause())
 if(evidence[i]){
 const display=detail.querySelector('.econtent'),bs=detail.querySelectorAll('.switches button')
 function chooseMedia(n){
 const [file,caption]=evidence[i][n],path='media/'+file
 display.innerHTML=(file.endsWith('.mp4')?'<video controls muted playsinline loop preload="metadata" src="'+path+'#t=0.1"></video>':'<a href="'+path+'" target="_blank" rel="noopener"><img src="'+path+'" alt="'+caption+'"></a>')+'<figcaption aria-live="polite">'+caption+(file.endsWith('.mp4')?'':' · Open image')+'</figcaption>'
 bs.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===n)))
 }
 bs.forEach((b,k)=>b.onclick=()=>chooseMedia(k));chooseMedia(0)
 }
 detail.showModal();detail.scrollTop=0
 if(options){
  const host=detail.querySelector('.viewer'),bar=detail.querySelector('.tabs')
  let current
  function show(key){
   if(current===key)return
   current=key
   cleanup();bar.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.key===key))
   if(key==='gears'){host.innerHTML='<video class="media" controls autoplay muted playsinline loop src="gears.mp4"></video>';cleanup=()=>{}}
   else cleanup=cadViewer(host,key)
  }
  if(options.length>1)options.forEach(([key,label])=>{const b=document.createElement('button');b.dataset.key=key;b.textContent=label;b.onclick=()=>show(key);bar.append(b)})
  show(options[0][0])
 }
}
$('filters').onclick=e=>{const b=e.target.closest('button');if(b)location.hash=keys[b.dataset.tab]}
content.onclick=e=>{const b=e.target.closest('[data-id]');if(b){if(+b.dataset.id===0){location.href="maya.html";return}openProject(+b.dataset.id)}}
$('close').onclick=()=>detail.close()
detail.onclose=()=>{if(!keys.includes(location.hash.slice(1)))history.replaceState(null,"","#all");cleanup();cleanup=()=>{};$('inside').replaceChildren();content.querySelectorAll('video').forEach(syncPreview)}
function projectRoute(){
 const id=['maya','rover','gearbox','drones','haptics','rhythm','traffic','loopy','omni','dashdukaan','churn','sites'].indexOf(location.hash.slice(1))
 if(id===0){location.replace('maya.html');return}
 if(id>=0)selected=id
 render()
 if(id>=0)openProject(id)
 else if(!detail.open&&location.hash)$('filters').querySelector('[aria-pressed=true]').focus({preventScroll:true})
}
window.onhashchange=()=>{if(detail.open){detail.addEventListener("close",projectRoute,{once:true});detail.close()}else projectRoute()}
projectRoute()
