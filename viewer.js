function cadBytes(s){
 if(Uint8Array.fromBase64)return Uint8Array.fromBase64(s)
 const raw=atob(s),bytes=new Uint8Array(raw.length)
 for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
 return bytes
}
window.parts3d={}
const files={}
function fetchPart(key){
 if(!files[key])files[key]=new Promise((resolve,reject)=>{
 const script=document.createElement('script');script.src=key+'.js';script.onload=resolve;script.onerror=reject;document.head.append(script)})
 return files[key]
}
function cadViewer(host,key){
 const gear=key==='gearbox'
 host.innerHTML='<div class="viewport"><canvas tabindex="0" aria-label="3D model. Arrow keys rotate. Plus and minus zoom."></canvas><div class="hint"></div></div><div class="controls"></div><div class="hint">Drag to orbit · Shift + drag to pan · Scroll or pinch to zoom</div>'
 const box=host.querySelector('.viewport'),canvas=box.querySelector('canvas'),hint=box.querySelector('.hint'),controls=host.querySelector('.controls')
 const poster=new Image()
 poster.alt='';poster.src=key+'-start.webp'
 poster.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:contain;pointer-events:none'
 box.prepend(poster)
 box.setAttribute('aria-busy','true')
 let dead=false,renderer,observer,frame,scene,view,queued,visible=true
 const dispose=()=>{dead=true;cancelAnimationFrame(frame);cancelAnimationFrame(queued);view?.disconnect();observer?.disconnect();scene?.traverse(m=>{m.geometry?.dispose();m.material?.dispose()});renderer?.dispose();renderer?.forceContextLoss();document.removeEventListener('fullscreenchange',fullLabel);document.removeEventListener('keydown',escape,true)}
 let full
 function fullLabel(){if(full)full.textContent=document.fullscreenElement||host.classList.contains('expand')?'Exit full':'Full screen'}
 function escape(e){if(e.key==='Escape'&&host.classList.contains('expand')){e.stopPropagation();e.preventDefault();host.classList.remove('expand');fullLabel()}}
 // Paint the exact initial camera view before starting the graphics context.
 poster.decode().catch(()=>{}).then(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done))))
 .then(()=>dead?null:Promise.all([fetchPart('three.min'),fetchPart(key)]))
 .then(()=>{
 const T=window.THREE
 if(dead)return
 renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.75))
 scene=new T.Scene()
 const camera=new T.OrthographicCamera(-1,1,1,-1,.01,150),rig=new T.Group(),assembly=new T.Group()
 scene.add(rig);rig.add(assembly)
 const decode=s=>(cadBytes(s)).buffer
 for(const [hex,role,lo,scale,p,f,matrices] of parts3d[key]){
  const g=new T.BufferGeometry(),packed=new Uint16Array(decode(p)),arr=new Float32Array(packed.length)
  for(let n=0;n<packed.length;n++)arr[n]=lo[n%3]+packed[n]*scale[n%3]
  g.setAttribute('position',new T.BufferAttribute(arr,3));g.setIndex(new T.BufferAttribute(new Uint16Array(decode(f)),1));g.computeVertexNormals()
  const mat=new T.MeshStandardMaterial({color:'#'+hex,side:T.DoubleSide,metalness:.28,roughness:.48})
  for(const matrix of matrices){
   let mesh=new T.Mesh(g,mat);mesh.applyMatrix4(new T.Matrix4().fromArray(matrix))
   mesh.userData={role,start:mesh.position.clone(),rot:mesh.rotation.z}
   assembly.add(mesh)
  }
 }
 if(gear)assembly.rotation.x=-Math.PI/2
 const bounds=new T.Box3().setFromObject(assembly),center=bounds.getCenter(new T.Vector3()),size=bounds.getSize(new T.Vector3()),span=Math.max(...size.toArray())
 assembly.position.sub(center);rig.scale.setScalar(2/span)
 scene.add(new T.HemisphereLight(0xfffaff,0xb0a599,1.7))
 for(let [x,y,z,s] of [[2,6,3,2.2],[-3,2,-4,2.4],[0,-1,4,.6]]){let l=new T.DirectionalLight(0xffffff,s);l.position.set(x,y,z);scene.add(l)}
 let yaw,pitch,zoom,dx,dy,spread=false,moving=false,angle=0,prev=0
 function requestDraw(){
  if(queued||dead||(moving&&visible))return
  queued=requestAnimationFrame(()=>{queued=0;if(!dead)render()})
 }
 function render(){
  const aspect=box.clientWidth/Math.max(1,box.clientHeight),h=Math.max(1,1/aspect)*(spread?1.98:1.36)/zoom
  camera.left=-h*aspect+dx;camera.right=h*aspect+dx;camera.top=h+dy;camera.bottom=-h+dy;camera.updateProjectionMatrix()
  camera.position.set(7*Math.sin(yaw)*Math.cos(pitch),7*Math.sin(pitch),7*Math.cos(yaw)*Math.cos(pitch));camera.lookAt(0,0,0)
  for(const m of assembly.children){
   const {role,start,rot}=m.userData;m.position.copy(start)
   if(gear){
    if(role==='planet'){m.position.applyAxisAngle(new T.Vector3(0,0,1),angle);m.rotation.z=rot+angle*(1-69/27);if(spread)m.position.z+=2.5}
    if(role==='ring'&&spread)m.position.z+=1.15
   }else if(spread){const c=m.geometry.boundingSphere.center.clone().applyQuaternion(m.quaternion).add(start).sub(center);m.position.addScaledVector(c,.46)}
  }
  renderer.render(scene,camera)
  if(poster.isConnected){poster.remove();box.removeAttribute('aria-busy')}
 }
 function control(text,fn,toggle=false){
  const b=document.createElement('button');b.textContent=text
  if(toggle)b.setAttribute('aria-pressed',false)
  b.onclick=()=>{if(toggle)b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');fn(b);render()};controls.append(b);return b
 }
 let inspectSelect
 if(gear){
 const tool=document.createElement('div');tool.className='inspect';tool.innerHTML='<label>Inspect <select><option value="">Assembly</option><option value="ring">Ring gear</option><option value="planet">Planet gears</option><option value="base">Base</option></select></label><span>Select a part to highlight it.</span>'
 controls.after(tool);inspectSelect=tool.querySelector('select')
 assembly.children.forEach(m=>m.userData.tint=m.material.color.clone())
 inspectSelect.onchange=()=>{assembly.children.forEach(m=>{if(!inspectSelect.value)m.material.color.copy(m.userData.tint);else m.material.color.set(m.userData.role===inspectSelect.value?'#ff510e':'#a7a7a2')});tool.querySelector('span').textContent=({'':'Select a part to highlight it.',ring:'The outer ring meshes with the planets.',planet:'The planet gears rotate as they travel around the center.',base:'The base supports the assembly.'})[inspectSelect.value];render()}
 }
 function magnify(f){zoom=Math.max(.28,Math.min(14,zoom*f))}
 control('−',()=>magnify(1/1.22)).ariaLabel='Zoom out';control('+',()=>magnify(1.22)).ariaLabel='Zoom in'
 const wire=control('Wireframe',b=>assembly.children.forEach(m=>m.material.wireframe=b.getAttribute('aria-pressed')==='true'),true)
 if(key!=='frame')control('Explode',()=>{spread=!spread},true)
 function animate(now){if(dead||!moving||!visible)return;angle+=Math.min(.05,(now-prev)/1000)*.52;prev=now;render();frame=requestAnimationFrame(animate)}
 view=new IntersectionObserver(([entry])=>{
  if(visible===entry.isIntersecting)return
  visible=entry.isIntersecting
  cancelAnimationFrame(frame)
  if(visible&&moving&&!dead){prev=performance.now();frame=requestAnimationFrame(animate)}
 })
 view.observe(box)
 if(gear)control('Motion',()=>{moving=!moving;cancelAnimationFrame(frame);prev=performance.now();if(moving)frame=requestAnimationFrame(animate)},true)
 function reset(){
  if(inspectSelect){inspectSelect.value='';assembly.children.forEach(m=>m.material.color.copy(m.userData.tint));inspectSelect.parentElement.nextElementSibling.textContent='Select a part to highlight it.'}
  yaw=key==='rover'?-1.02:.64;pitch=gear?.86:key==='rover'?.32:.61;zoom=key==='rover'?1.11:gear?1.02:key==='frame'?.95:1.08;dx=dy=angle=0;moving=spread=false
  controls.querySelectorAll('[aria-pressed]').forEach(b=>b.setAttribute('aria-pressed',false));assembly.children.forEach(m=>m.material.wireframe=false)
 }
 control('Reset',reset)
 full=control('Full screen',async()=>{if(document.fullscreenElement)await document.exitFullscreen();else if(host.classList.contains('expand'))host.classList.remove('expand');else try{await host.requestFullscreen()}catch{host.classList.add('expand')}fullLabel()})
 document.addEventListener('fullscreenchange',fullLabel);document.addEventListener('keydown',escape,true)
 const fingers=new Map()
 canvas.oncontextmenu=e=>e.preventDefault()
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);fingers.set(e.pointerId,[e.clientX,e.clientY])}
 canvas.onlostpointercapture=e=>fingers.delete(e.pointerId)
 canvas.onpointermove=e=>{
  let old=fingers.get(e.pointerId);if(!old)return
  let x=e.clientX,y=e.clientY,u=x-old[0],v=y-old[1]
  if(fingers.size>1||e.shiftKey||e.buttons===2){
   if(fingers.size>1){const [a,b]=[...fingers.values()].find(p=>p!==old);magnify(Math.hypot(x-a,y-b)/Math.max(1,Math.hypot(old[0]-a,old[1]-b)));u/=2;v/=2}
   const unit=(camera.top-camera.bottom)/box.clientHeight;dx-=u*unit;dy+=v*unit
  }else{yaw-=u*.01;pitch=Math.max(-1.565,Math.min(1.565,pitch+v*.01))}
  fingers.set(e.pointerId,[x,y]);requestDraw()
 }
 canvas.addEventListener('wheel',e=>{e.preventDefault();magnify(Math.exp(-e.deltaY*.0015));requestDraw()},{passive:false})
 canvas.onkeydown=e=>{let k=e.key;if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','=','-'].includes(k))return;e.preventDefault();yaw+=(k==='ArrowLeft'?1:k==='ArrowRight'?-1:0)*.13;pitch=Math.max(-1.56,Math.min(1.56,pitch+(k==='ArrowUp'?1:k==='ArrowDown'?-1:0)*.13));if(k.length===1)magnify(k==='-'?.8:1.25);requestDraw()}
 reset();hint.textContent='3D  /  '+({frame:'PRINTED FRAME',fpv:'FPV CONCEPT',rover:'ROVER ASSEMBLY',gearbox:'PLANETARY GEARBOX'})[key]
 observer=new ResizeObserver(()=>{if(dead||!box.clientWidth)return;renderer.setSize(box.clientWidth,box.clientHeight,false);render()});observer.observe(box)
 }).catch(err=>{console.error(err);box.removeAttribute('aria-busy');hint.textContent='3D unavailable. Check WebGL and the local model files.'})
 return dispose
}

