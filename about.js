const by=id=>document.getElementById(id)
const skills=[
 ['robot','Robot learning','Isaac Lab · PPO · Motion imitation','I co-trained a Bharatanatyam policy for Maya. Here, the network uses 154 inputs to produce 29 joint actions per step. Drag to orbit or slow down the dance.','Maya','maya'],
 ['vision','Computer vision','Python · OpenCV · YOLO','I tested fish detection by pixel intensity before training YOLO. Drag the fish and adjust the threshold to see how my early approach can lose the target.','Fish Rover','rover'],
 ['mechanical','Mechanical design','Fusion 360 · CAD assembly · 3D printing','I designed and printed a planetary gearbox to explore how speed and torque are related. Rotate the model or try Motion to see an illustration of the gear movement.','Planetary Gearbox','gearbox'],
 ['ml','Machine learning','Python · pandas · scikit-learn · Regression','In my churn coursework, I explored logistic regression. Try changing the decision threshold in this new example. How many customers who left can you identify before too many others are flagged?','Telecom Churn','churn'],
 ['ai','Applied AI','n8n · Pinecone · ElevenLabs','I built backend workflows for Rhythm AI and worked on shared retrieval and voice retries. Pick a sample request to explore the three roles and simulate a voice failure.','Rhythm AI','rhythm']
]
const mobile=matchMedia('(max-width:720px)'),example=by('example'),demo=by('demo')
let dispose=()=>{},selected=-1
const buttons=document.querySelectorAll('[data-page]')
buttons.forEach(b=>b.onclick=()=>location.hash=b.dataset.page)
by('areas').innerHTML=skills.map(([slug,title,tools,description],i)=>'<div class="area"><button aria-controls="info'+i+'" aria-expanded="false"><span>0'+(i+1)+'</span>'+title+'</button><div hidden id="info'+i+'"><small>'+tools+'</small><p>'+description+'</p></div></div>').join('')
const areas=[...document.querySelectorAll('.area')]
areas.forEach((a,i)=>a.querySelector('button').onclick=()=>{if(selected===i){
 const folded=example.hidden=!example.hidden
 by('info'+i).hidden=folded
 a.querySelector('button').setAttribute('aria-expanded',!folded)
 if(!folded)window.dispatchEvent(new Event('resize'))
 return
}location.hash=skills[i][0]})
function place(){if(selected<0)return;(mobile.matches?areas[selected]:by('skills')).append(example)}
mobile.onchange=place
function show(){
 const hash=location.hash.slice(1),idx=skills.findIndex(s=>s[0]===hash),i=hash==='skills'?0:idx
 if(i===selected){if(example.hidden&&i>=0)areas[i].querySelector("button").click();return}
 example.hidden=false;dispose();dispose=()=>{};demo.replaceChildren();selected=i
 by('skills').hidden=i<0;by('bio').hidden=i>=0
 by('pageTitle').innerHTML=(i<0?'About me':'Interactive Lab')+'<span>.</span>'
 document.title=(i<0?'About':'Interactive Lab')+' — Prince Koshiya'
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===Number(i>=0)))
 if(i<0){window.scrollTo(0,0);return}
 areas.forEach((el,k)=>{el.querySelector('button').setAttribute('aria-expanded',i===k);by('info'+k).hidden=i!==k})
 const [,title,,,name,slug]=skills[i]
 place();by('project').textContent=name+' ↗';by('project').href='work.html#'+slug
 if(i===0)demo.innerHTML='<iframe loading="eager" src="index.html#demo" title="Maya live policy simulation"></iframe><small>Live policy · Adapted MuJoCo simulation · Interactive reconstruction</small>'
 if(i===1)fishDemo()
 if(i===2){demo.innerHTML='<div class="viewer"></div>';dispose=cadViewer(demo.firstChild,'gearbox')}
 if(i===3)chartDemo()
 if(i===4)flowDemo()
 if(mobile.matches&&hash!=='skills')areas[i].scrollIntoView({block:'start'})
 else window.scrollTo(0,0)
}
function fishDemo(){
 demo.innerHTML='<div class="box"><small>PIXEL DETECTION　/　SYNTHETIC TANK</small><canvas tabindex="0" aria-label="Move the fish by dragging or with arrow keys" width="400" height="208" id="tank"></canvas><label>Threshold <input type="range" id="level" min="0" max="200" value="60"><output id="value"></output></label><div class="row"><small id="found"></small><button id="binary" aria-pressed="false">Show mask</button></div><p>Dark pixels form a mask. The detector finds its center and ignores the tank edges. This example runs locally without YOLO.</p></div>'
 const track=document.createElement("div");track.innerHTML='<div class="track"><img src="rover-start.webp" alt="Illustrative rover position"></div><small id="direction"></small> <button id="resetFish">Reset</button>';by("tank").after(track)
 const cv=by('tank'),ctx=cv.getContext('2d',{willReadFrequently:true}),lev=by('level'),btn=by('binary')
 let x=235,y=100,mask=false
 function draw(){
  const threshold=+lev.value
  ctx.fillStyle='#c7dedc';ctx.fillRect(0,0,400,208);ctx.strokeStyle='#a8c9c5';ctx.lineWidth=.6
  for(let i=0;i<400;i+=20){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,208);ctx.moveTo(0,i);ctx.lineTo(400,i);ctx.stroke()}
  ctx.fillStyle='#262831';ctx.beginPath();ctx.ellipse(x,y,26,10,0,0,2*Math.PI);ctx.fill()
  ctx.beginPath();ctx.moveTo(x-19,y);ctx.lineTo(x-37,y-11);ctx.lineTo(x-34,y);ctx.lineTo(x-37,y+11);ctx.fill()
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x+15,y-2,2,0,7);ctx.fill()
  const frame=ctx.getImageData(0,0,400,208),a=frame.data
  let minX=400,maxX=0,minY=208,maxY=0,n=0,sx=0,sy=0
  for(let k=0;k<a.length;k+=4){
   const u=k/4%400,v=Math.floor(k/1600),dark=u>=30&&u<370&&v>=30&&v<178&&(.299*a[k]+.587*a[k+1]+.114*a[k+2])<=threshold
   if(dark){sx+=u;sy+=v;n++;minX=Math.min(u,minX);minY=Math.min(v,minY);maxX=Math.max(u,maxX);maxY=Math.max(v,maxY)}
   if(mask)a[k]=a[k+1]=a[k+2]=dark?245:22
  }
  if(mask)ctx.putImageData(frame,0,0)
  ctx.strokeStyle=mask?'#777':'#6b938f';ctx.setLineDash([4,4]);ctx.strokeRect(30,30,340,148);ctx.setLineDash([])
  const found=n>=50&&n<=1500&&(maxX-minX)>1.8*(maxY-minY)
  if(found){ctx.strokeStyle=ctx.fillStyle='#ff510e';ctx.lineWidth=2;ctx.strokeRect(minX-5,minY-5,maxX-minX+10,maxY-minY+10);ctx.beginPath();ctx.arc(sx/n,sy/n,3,0,7);ctx.fill()}
  by('found').textContent=found?'CENTER  ('+Math.round(sx/n)+', '+Math.round(sy/n)+')':'TARGET LOST'
  if(found)track.querySelector('img').style.left=(sx/n/4)+'%';by('direction').textContent=!found?'STOP · NO DETECTION':sx/n<184?'← LEFT':sx/n>216?'RIGHT →':'CENTERED';by('value').value=threshold
 }
 function move(a,b){x=Math.max(37,Math.min(373,a));y=Math.max(12,Math.min(196,b));draw()}
 function drag(e){let r=cv.getBoundingClientRect();move((e.clientX-r.left)*400/r.width,(e.clientY-r.top)*208/r.height)}
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);drag(e)};cv.onpointermove=e=>{if(cv.hasPointerCapture(e.pointerId))drag(e)}
 cv.onkeydown=e=>{const d={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowUp:[0,-8],ArrowDown:[0,8]}[e.key];if(d){e.preventDefault();move(x+d[0],y+d[1])}}
 btn.onclick=()=>{mask=!mask;btn.textContent=mask?'Show tank':'Show mask';btn.setAttribute('aria-pressed',mask);draw()};lev.oninput=draw;by('resetFish').onclick=()=>{lev.value=60;move(235,100)};draw()
}
function chartDemo(){
 demo.innerHTML='<div class="box"><small>LOGISTIC REGRESSION　/　1,409 TEST ROWS</small><svg class="graph" viewBox="0 0 420 180" aria-label="Precision and recall by threshold"></svg><label>Threshold <input type="range" id="level" min="0" max="100" value="50"><output id="value"></output></label><div class="metrics"></div><p id="meaning"></p><small>New local fit on the Telco CSV using tenure, monthly charges and contract type. The model trained on 5,634 rows.</small></div>'
 const svg=demo.querySelector('svg'),ratio=(a,b)=>b?a/b:null
 const stats=counts.map(([tp,fp,fn])=>[ratio(tp,tp+fp),ratio(tp,tp+fn)])
 const chart=[0,1].map(i=>'<polyline fill="none" stroke="'+(i?'#171412':'#e44500')+'" stroke-width="2.8" points="'+stats.map((d,j)=>d[i]===null?'':(32+j*3.7)+','+(149-136*d[i])).join(' ')+'"/>').join('')
 function update(){
  const k=+by('level').value,[tp,fp,fn]=counts[k],pct=n=>n===null?'—':Math.round(100*n)+'%',x=32+k*3.7
  by('value').value=(k/100).toFixed(2)
  svg.innerHTML='<g stroke="#afa89f"><path d="M32 13H402M32 81H402M32 149H402"/></g><g font-size="12" font-family="monospace"><text x="0" y="17">100%</text><text x="3" y="85">50%</text><text x="8" y="151">0%</text><text x="30" y="169">0</text><text x="206" y="169">0.5</text><text x="396" y="169">1</text></g>'+chart+'<path stroke="#777" stroke-dasharray="3 3" d="M'+x+' 10V150"/>'+stats[k].map((v,i)=>v===null?'':'<circle cx="'+x+'" cy="'+(149-136*v)+'" r="5" fill="'+(i?'#111':'#e44500')+'"/>').join('')
  demo.querySelector('.metrics').innerHTML='<span style="color:#c33c00">Precision<b>'+pct(stats[k][0])+'</b></span><span>Recall<b>'+pct(stats[k][1])+'</b></span><span>False alarms<b>'+fp+'</b></span>'
  by('meaning').textContent='The model flags '+(tp+fp)+' customers and catches '+tp+' of the '+(tp+fn)+' who left.'+(!tp&&!fp?' Precision is undefined when nobody is flagged.':'')
 }
 by('level').oninput=update;update()
}
function flowDemo(){
 demo.innerHTML='<div class="box flowbox"><small>RHYTHM AI　/　ILLUSTRATIVE WORKFLOW</small><div class="tabs"><button>Reflect</button><button>Plan</button><button>Analyze</button></div><h3></h3><div class="flow"></div><p id="role"></p><label class="simfail"><input type="checkbox" id="retry">Simulate a failed voice request</label><p id="result" aria-live="polite"></p><small>Scripted samples · No external services or recordings</small></div>'
 const samples=[['Kripa','Help me reflect on today’s test.','Kripa supports a reflective conversation.'],['Neev','Plan my next three practice sessions.','Neev helps organize daily tasks.'],['Lavish','Compare my practice time this week.','Lavish helps analyze patterns.']]
 const choices=demo.querySelectorAll('.tabs button')
 let current=0
 function update(){
  const [name,q,body]=samples[current],failed=by('retry').checked
  choices.forEach((b,i)=>b.setAttribute('aria-pressed',current===i))
  demo.querySelector('h3').textContent='“'+q+'”'
  demo.querySelector('.flow').innerHTML='<b>'+name+'</b><i>→</i><b>Retrieval</b><i>→</i><b>'+(failed?'Retry':'Voice')+'</b>'
  by('role').textContent=body+' The workflow looks up relevant context before requesting speech.'
  by('result').textContent=failed?'The first voice request times out. The workflow retries the voice step using the same reply.':'The voice service returns audio on the first attempt.'
 }
 choices.forEach((b,i)=>b.onclick=()=>{current=i;update()});by('retry').onchange=update;update()
}
window.onhashchange=show;show()
