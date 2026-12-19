// Paint a low-resolution extension of the current frame behind the original.
(()=>{
 const seen=new WeakSet()
 function attach(v){
  if(seen.has(v))return
  seen.add(v)
  const host=v.parentElement
  if(!host)return
  const card=host.classList.contains('art')
  const box=document.createElement('div'),canvas=document.createElement('canvas')
  box.className='cinema'+(card?' card-film':'')
  canvas.width=48;canvas.height=32;canvas.setAttribute('aria-hidden','true')
  const ctx=canvas.getContext('2d')
  if(card){host.classList.add('card-film');host.prepend(canvas);canvas.className='ambient'}
  else{v.before(box);box.append(canvas,v);canvas.className='ambient'}
  let last=-1
  function paint(){
   if(!v.isConnected||!v.videoWidth||v.readyState<2)return
   if(last!==v.currentTime){ctx.drawImage(v,0,0,48,32);last=v.currentTime}
  }
  function size(){
   if(!v.videoWidth)return
   const ratio=v.videoWidth/v.videoHeight
   box.style.setProperty('--aspect',ratio)
   box.classList.toggle('vertical',ratio<.85)
   paint()
  }
  v.addEventListener('loadedmetadata',size);v.addEventListener('loadeddata',size)
  v.addEventListener('timeupdate',paint);v.addEventListener('seeked',paint)
  size()
 }
 function scan(node){
  if(node.nodeType!==1||!node.isConnected)return
  if(node.matches('video'))attach(node)
  else node.querySelectorAll('video').forEach(attach)
 }
 scan(document.body)
 new MutationObserver(records=>records.forEach(r=>r.addedNodes.forEach(scan))).observe(document.body,{childList:true,subtree:true})
})()
