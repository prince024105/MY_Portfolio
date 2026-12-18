const el=id=>document.getElementById(id),panel=document.querySelector('dialog'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
let react=()=>{},timer
el('credits').onclick=()=>panel.showModal()
el('close').onclick=()=>panel.close()
el('copy').onclick=async()=>{
 const address=el('email').textContent
 let ok=false
 try{await navigator.clipboard.writeText(address);ok=true}catch{
  const s=getSelection(),r=document.createRange();r.selectNodeContents(el('email'));s.removeAllRanges();s.addRange(r)
  try{ok=document.execCommand('copy')}catch{}
  if(ok)s.removeAllRanges()
 }
 clearTimeout(timer);el('notice').textContent=ok?'Email copied ✓':'Email selected · Copy to clipboard'
 if(ok)react('dance')
 timer=setTimeout(()=>el('notice').textContent='',3000)
}
const box=el('stage'),stride=el('stride'),floor=el('floor'),entry=.75
 let distance,start,elapsed=reduce.matches?4.25:entry,last=0,paused=reduce.matches,action='',since=-10,hover=false,lookX=0,lookZ=0,aimX=0,aimZ=0,aimTime=-10
let live=false,scale=0,pending=''
function preview(t){
 const still=t>=3.6
 if(still!==stride.hidden){
  stride.hidden=still
  floor.src=still?'duck-still.webp':'duck-grid.webp'
 }
 if(still)return
 // Twelve full-mesh renders cover one half-second gait cycle.
 const i=Math.round(t*24)%12
 const travel=start*(1-t/2.76)
 const x=scale*travel/(.745*Math.hypot(1,.15)*2*Math.tan(14*Math.PI/180))
 stride.style.transform='translate(calc(-50% + '+x+'px),-50%)'
 stride.firstElementChild.style.transform='translate('+(-25*(i%4))+'%,'+(-100*Math.floor(i/4)/3)+'%)'
}
let draw=preview,resize=()=>{
 const w=box.clientWidth,h=box.clientHeight
 if(!w||!h)return
 scale=Math.min(h,w/.82)
 distance=.745*h/scale
 start=Math.min(.57,.25*distance*w/h+.065)
 floor.style.height=stride.style.height=scale+'px'
 stride.style.width=.8*scale+'px'
 preview(elapsed)
}
 function controls(){resumeAnimation();el('pause').textContent=paused?'Play ▶':'Pause Ⅱ';el('duck').setAttribute('aria-label',paused?'Play Microduck animation':'Play with Microduck')}
 let inView=true,frameId
 function schedule(){
  if(!frameId&&!paused&&!panel.open&&inView&&!document.hidden)frameId=requestAnimationFrame(tick)
 }
 function resumeAnimation(){last=0;schedule()}
 document.addEventListener('visibilitychange',resumeAnimation)
 panel.addEventListener('close',resumeAnimation)
 new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;resumeAnimation()}).observe(box)
 function tick(now){
  frameId=0
  const dt=last?Math.min(.06,(now-last)/1000):0;last=now
  if(live&&pending&&!paused){react(pending);pending=''}
  if(!paused&&!panel.open&&!document.hidden&&inView){if(live||elapsed<2)elapsed=Math.min(live?Infinity:2,elapsed+dt);draw(elapsed,dt)}
  if(live||elapsed<2)schedule()
 }
 react=kind=>{
  if(paused&&kind==='dance')return
  paused=false;controls()
  if(!live){pending=kind;return}
  if(elapsed<3.6)elapsed=3.6
  action=kind;since=elapsed
 }
 el('duck').onclick=()=>react('nod')
 el('pause').onclick=()=>{paused=!paused;controls()}
 el('replay').onclick=()=>{pending='';elapsed=entry;since=-10;action='';paused=false;aimTime=-10;lookX=lookZ=0;controls()}

reduce.onchange=()=>{if(reduce.matches){elapsed=4.25;paused=true;controls();draw(elapsed,0)}}
let width,height
new ResizeObserver(()=>{
 if(width!==box.clientWidth||height!==box.clientHeight)resize()
 width=box.clientWidth;height=box.clientHeight
}).observe(box)
resize();width=box.clientWidth;height=box.clientHeight;controls()
async function setup(){
 const T=THREE,canvas=document.querySelector('canvas'),scene=new T.Scene(),camera=new T.PerspectiveCamera(28,1,.01,6)
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:"high-performance"})
 renderer.setPixelRatio(devicePixelRatio)
 const [bones,geometry]=await loadVisualModel('microduck'),nodes=[],joints={},feet=[],materials=new Map()
 function pose(m,p,[w,x,y,z]){m.position.fromArray(p);m.quaternion.set(x,y,z,w).normalize()}
 for(const [key,parent,p,q,angle,parts] of bones){
  const joint=new T.Group();pose(joint,p,q);(nodes[parent]||scene).add(joint);nodes.push(joint)
  const base=joint.quaternion.clone()
  joints[key]=a=>{joint.quaternion.copy(base);joint.rotateZ(a)}
  joints[key](angle)
  for(const [name,pos,quat,rgb] of parts){
   let color=new T.Color().setRGB(...rgb,T.SRGBColorSpace)
   if(name.includes('xl330')||name==='neck'||name.startsWith('leg_'))color.setHex(0x25252b)
   if(name==='face_part')color.setHex(0x99978e)
   const id=color.getHex()
   if(!materials.has(id))materials.set(id,new T.MeshStandardMaterial({color,roughness:.48,metalness:.16,side:T.DoubleSide}))
   const m=new T.Mesh(geometry[name],materials.get(id))
   m.matrixAutoUpdate=false
   pose(m,pos,quat);m.updateMatrix();joint.add(m)
   if(name==='eye'){
    // Recessed optical insert for the empty lens aperture in the simulation shell.
    const glass=new T.Mesh(new T.SphereGeometry(.0094,36,24),new T.MeshPhongMaterial({color:0x08090d,specular:0x6b767e,shininess:100}))
    glass.scale.y=.45;glass.position.set(0,-.059,.0202);m.add(glass)
   }
   if(name.startsWith('sole_'))feet.push(m)
  }
 }
 const root=nodes[0]
 scene.add(new T.HemisphereLight(0xfffcf6,0xbeb6aa,1.72))
 for(const [x,y,z,s] of [[2,-3,4,2.1],[-2,2,3,3.1],[3,2,1,1.1]]){
  const l=new T.DirectionalLight(0xfff9f3,s);l.position.set(x,y,z);scene.add(l)
 }
 const grid=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({transparent:true,depthWrite:false,
 vertexShader:'varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec2 v;void main(){vec2 p=v/.034;vec2 h=abs(fract(p-.5)-.5)/fwidth(p);float a=1.-min(1.,min(h.x,h.y));gl_FragColor=vec4(.41,.36,.3,a*.31*(1.-smoothstep(.065,.38,length(v))));}'}))
 scene.add(grid)
 const ring=new T.Mesh(new T.RingGeometry(.107,.108,160),new T.MeshBasicMaterial({color:0xff510e,side:T.DoubleSide}));scene.add(ring)
 const shade=document.createElement('canvas');shade.width=shade.height=128
 const ctx=shade.getContext('2d'),grad=ctx.createRadialGradient(64,64,0,64,64,64)
 grad.addColorStop(0,'#251509d0');grad.addColorStop(.48,'#29180550');grad.addColorStop(1,'#28180900');ctx.fillStyle=grad;ctx.fillRect(0,0,128,128)
 const tex=new T.CanvasTexture(shade)
 function shadow(w,h){let m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}));scene.add(m);return m}
 const shadows=[shadow(.093,.086),shadow(.093,.086),shadow(.195,.31)]
 camera.up.set(0,0,1)

 const sat=x=>Math.max(0,Math.min(x,1)),smooth=x=>sat(x)**2*(3-2*sat(x)),ease=(x,a,b)=>smooth((x-a)/(b-a))
 const pi=Math.PI,twopi=pi*2,sin=Math.sin,cos=Math.cos
 resize=()=>{
  const w=box.clientWidth,h=box.clientHeight
  if(!w||!h)return
  camera.aspect=w/h;distance=.745*Math.max(1,.82/camera.aspect)
  start=Math.min(.57,.25*distance*camera.aspect+.065)
  camera.position.set(distance,0,.132+distance*.15);camera.lookAt(0,0,.132);camera.updateProjectionMatrix()
  renderer.setSize(w,h,false);draw(elapsed,0)
 }
 // Solve two equal-length links in the hip plane and keep the sole level.
 function leg(side,forward,lift,compression,lean,yaw){
  const s=side==='left'?1:-1
  const x=forward-.0039,z=.0731-lift-compression
  const bend=Math.acos(sat(Math.hypot(x,z)/.084)),slope=Math.atan2(x,z)
  const hip=-.458-(slope-bend+.560),knee=-.005+2*bend-1.014
  joints[side+'_hip_yaw'](yaw)
  joints[side+'_hip_roll'](-s*.087-lean)
  joints[side+'_hip_pitch'](s*hip);joints[side+'_knee'](s*knee);joints[side+'_ankle'](s*(knee-hip))
 }
 const soles=feet.map(m=>{m.geometry.computeBoundingBox();return m.geometry.boundingBox.getCenter(new T.Vector3())})
 const v=new T.Vector3()
 draw=(t,dt)=>{
  const stepTime=Math.min(12,t*4),s=stepTime*pi,walk=1-ease(t,2.64,3.02),turn=ease(t,2.6,3.55)
  const pace=Math.max(0,Math.min(1,(3-t)/.48)),step=start/11.04
  const travel=step*4*(Math.max(0,2.52-t)+.24*pace*pace)
  const turnStep=sin(pi*turn),notice=ease(t,3.45,3.95)*(1-ease(t,4.8,5.3))
  const cycle=Math.max(0,t-5.1)%10,glance=ease(cycle,.2,.7)-ease(cycle,1.2,1.8),other=ease(cycle,1.8,2.35)-ease(cycle,2.85,3.55)
  const balance=ease(cycle,3.65,4.35)-ease(cycle,5.15,5.85),tap=ease(cycle,4.08,4.6)-ease(cycle,5,5.48)
  const bob=ease(cycle,6.3,6.6)-ease(cycle,7.45,7.9),peek=ease(cycle,8.05,8.5)-ease(cycle,9.2,9.9)
  const a=t-since,dance=action==='dance'?ease(a,0,.25)*(1-ease(a,2.25,2.65)):0
  const nod=action==='nod'?sin(4*pi*sat(a/1.24))*sin(pi*sat(a/1.24)):0
  const play=1-dance,beat=a*twopi*1.65
  const track=t-aimTime<2.1?1:0,follow=ease(t,4.7,5.2),damp=1-Math.exp(-dt*7)
  lookX+=((hover?-.84:aimX*track)-lookX)*damp;lookZ+=((hover?.25:aimZ*track)-lookZ)*damp
  const swing=sin(s)*walk,weight=-.009*swing-.023*balance*play-.013*dance*sin(beat)
  root.rotation.z=-pi/2*(1-turn)+.045*swing+.115*dance*sin(beat)+.075*(other-glance)*play
  root.position.set(-sin(root.rotation.z)*weight,travel+cos(root.rotation.z)*weight,0)
  const dip=.0035*swing*swing+.003*turnStep+.002*(1+sin(3*t))+.006*dance*(1-cos(beat*2))+.005*bob*(1+sin(9*t))
  for(const side of ['left','right']){
   const sign=side==='left'?1:-1
   const phase=sign*sin(s),lift=.014*Math.max(0,phase)**2*walk+.008*Math.max(0,sign*sin(turn*twopi))**2+.011*dance*Math.max(0,sign*sin(beat))**2
   const kick=sign===1?tap*play:0
   leg(side,-sign*step*.55*cos(s)*walk+.022*kick,lift+.021*kick,dip,weight*8,sign*.17*turnStep)
  }
  const neck=.31+.048*sin(t*2.5)+.11*notice-.19*nod-.085*balance
  joints.neck_pitch(neck)
  joints.head_pitch(neck-.13+.075*swing+.32*tap*play+.095*bob*sin(t*9)+.26*nod+.12*dance*sin(beat*2)+lookZ*follow)
  joints.head_yaw(.52*sin(pi*ease(t,2.27,3.55))+follow*(lookX+(.58*other-.66*glance)*(1-.86*track)*(hover?0:1)*play)+.21*dance*sin(beat))
  joints.head_roll(.29*notice+.105*swing-.19*other*play+.2*peek-.24*tap+.29*dance*sin(beat)+.18*nod+.05*sin(t*1.8))
  joints.mouth(.02+.22*dance*Math.max(0,sin(beat*2))+.13*Math.abs(nod)+.1*peek)
  root.updateMatrixWorld(true)
  let floor=Infinity
  for(const m of feet){
   const pos=m.geometry.userData.support,mat=m.matrixWorld.elements
   for(let i=0;i<pos.length;i+=3)floor=Math.min(floor,pos[i]*mat[2]+pos[i+1]*mat[6]+pos[i+2]*mat[10]+mat[14])
  }
  root.position.z=-floor
  feet.forEach((m,i)=>{v.copy(soles[i]).applyMatrix4(m.matrixWorld);shadows[i].position.set(v.x,v.y,.0002);shadows[i].material.opacity=Math.max(.08,.96-(v.z-floor)*33)})
  shadows[2].position.set(-.012,travel,.0001);shadows[2].material.opacity=.38
  ring.material.transparent=true;ring.material.opacity=ease(t,1.9,3.25)
  renderer.render(scene,camera)
 }
 document.addEventListener('pointermove',e=>{
  if(e.pointerType==='touch')return
  const r=box.getBoundingClientRect()
  aimX=Math.atan((e.clientX-r.left-r.width/2)/r.width*1.65)*.8
  aimZ=Math.atan((e.clientY-r.top-r.height*.25)/r.height)*.6;aimTime=elapsed
  canvas.style.cursor=Math.abs(e.clientX-r.left-r.width/2)<r.height*.24?'pointer':'default'
 })
 document.documentElement.onpointerleave=()=>{aimTime=-10;hover=false}
 for(const a of document.querySelectorAll('.send,.address')){
  a.onpointerenter=()=>hover=true;a.onpointerleave=()=>hover=false;a.addEventListener('focusin',()=>hover=true);a.addEventListener('focusout',()=>hover=false)
 }
 resize()
 live=true;resumeAnimation()
 box.classList.add('live')
 performance.mark('duck-live')
 el('entrance').remove()
}
async function boot(){
 const image=paused?floor:stride.firstElementChild
 await image.decode().catch(()=>{})
 await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))
 await Promise.all(['three.min.js','model-loader.js','microduck.js'].map(src=>new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  script.src=src;script.onload=resolve;script.onerror=reject
  document.head.append(script)
 })))
 await setup()
}
boot().catch(error=>{
 console.error(error)
 react=()=>{};paused=true;elapsed=4.25;preview(elapsed)
 el('pause').hidden=el('replay').hidden=true
 el('duck').disabled=true
})

