const by=id=>document.getElementById(id)
const skills=[
 ['robot','Robot learning','Isaac Lab · PPO · Motion imitation','I co-trained a Bharatanatyam policy for Maya. Here, the network uses 154 inputs to produce 29 joint actions per step. Drag to orbit the live simulation.','Maya','maya'],
 ['vision','Computer vision','Python · OpenCV · YOLO','I tested fish detection by pixel intensity before training YOLO. This interactive tank tracks the koi’s orange markings using colour contrast. Drag the koi or adjust the threshold to see when the tracker loses it. Show the mask to inspect the pixels that steer the rover.','Fish Rover','rover'],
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
 if(i===0)demo.innerHTML='<div id="trial"><iframe src="index.html#demo" title="Maya performing Bharatanatyam in simulation"></iframe><small>Bharatanatyam · MuJoCo simulation · 29 joint actions</small></div>'
 if(i===1)dispose=koiTank(demo)
 if(i===2){demo.innerHTML='<div class="viewer"></div>';dispose=cadViewer(demo.firstChild,'gearbox')}
 if(i===3)chartDemo()
 if(i===4)flowDemo()
 if(mobile.matches&&hash!=='skills')areas[i].scrollIntoView({block:'start'})
 else window.scrollTo(0,0)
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

window.addEventListener('message',e=>{
 const iframe=document.querySelector('#trial iframe')
 if(iframe&&iframe.contentWindow===e.source&&e.origin===location.origin&&e.data==='recorded-studio')iframe.nextElementSibling.textContent='Bharatanatyam · Recorded simulation'
})
