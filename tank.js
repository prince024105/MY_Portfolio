function koiTank(container){
 container.innerHTML=`<div class="pond"><div class="pond-head"><b>Fish Rover</b><span>LIVE · SYNTHETIC FEED</span></div><canvas width="720" height="460" id="tank" tabindex="0" aria-label="Synthetic pond. Drag or use arrow keys to guide the koi."></canvas>
 <div class="telemetry"><output id="target"></output><b id="heading"></b></div>
 <div class="pond-tools"><label>Colour threshold <input type="range" min="0" max="240" value="110" id="threshold"><output id="level"></output></label><button id="mask" aria-pressed="false">Show mask</button><button id="swim">Pause</button></div></div>`
 const $=id=>container.querySelector('#'+id),v=$('tank'),c=v.getContext('2d',{willReadFrequently:true}),W=v.width,H=v.height,pi=Math.PI
 let t=0,x=350,y=230,a=0,drag=false,goal=null,mask=false,paused=matchMedia('(prefers-reduced-motion:reduce)').matches,frame,last=0,trail=[],rings=[]
 const grad=c.createLinearGradient(0,0,W,H);['#117c85','#065767','#053343','#092739'].forEach((col,i)=>grad.addColorStop(i/3,col))
 function oval(x,y,w,h,color,r=0){c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,r,0,pi*2);c.fill()}
 function stroke(color,width){c.strokeStyle=color;c.lineWidth=width;c.stroke()}
 function pond(){
 c.fillStyle=grad;c.fillRect(0,0,W,H)
 for(let j=0;j<17;j++){
 c.beginPath()
 for(let i=-20;i<W+24;i+=10)c.lineTo(i,j*33-40+14*Math.sin(i/45+j*.7+t*.74)+6*Math.cos(i/28-j+t))
 stroke('#90fff522',1.3)
 }
 for(let j=0;j<110;j++)oval((j*247+12*Math.sin(t+j))%W,(j*87+H-t*4%H)%H,1+j%3,1+j%3,'#caffee38')
 for(const [u,w,r] of [[34,25,54],[98,68,32],[26,110,21],[680,427,62],[597,451,35],[710,340,28]]){
 c.save();c.translate(u,w+3*Math.sin(t+u));c.rotate(u+.06*Math.sin(t));oval(3,7,r,r,'#001c2944')
 c.beginPath();c.moveTo(0,0);c.arc(0,0,r,.34,6.24);c.closePath();c.fillStyle='#277e6d';c.fill();stroke('#57b29a',2)
 for(let i=.5;i<6;i+=.65){c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(i)*r*.94,Math.sin(i)*r*.94);stroke('#9af6bd42',1)}c.restore()
 }
 for(const [u,w,start] of rings){const age=t-start;if(age>=0&&age<2){c.beginPath();c.arc(u,w,age*48+4,0,pi*2);stroke('rgba(184,255,244,'+(.38*(1-age/2))+')',1.6)}}
 }
 function koi(){
 c.save();c.translate(x,y);c.rotate(a)
 const flick=11*Math.sin(t*6)
 oval(-6,10,59,18,'#00192466')
 for(const sign of [-1,1]){
 oval(-52,flick+sign*8,18,6,'#ffeed2',-sign*.5-flick/50)
 oval(4,sign*18,14,7,'#ffdeb9',-sign*.65+.2*Math.sin(t*5))
 }
 c.beginPath();c.moveTo(-54,flick);c.bezierCurveTo(-23,flick*.25-8,25,-35,41,-5);c.quadraticCurveTo(47,1,40,7);c.bezierCurveTo(18,33,-22,flick*.2+8,-54,flick);c.fillStyle='#fff4de';c.fill();c.clip()
 oval(-31,flick*.5,9,13,'#ef4714');oval(1,-8,15,12,'#fa5318');oval(-10,11,13,11,'#ef4816');oval(29,2,10,15,'#ff5817');oval(20,9,7,5,'#283336')
 oval(0,-1,17,3,'#ffffff88')
 for(const j of [-9,9]){oval(33,j,3.4,3.4,'#09202a');oval(34,j-1,1,1,'white')}
 c.restore()
 }
 function render(){
 pond();koi()
 const f=c.getImageData(0,0,W,H),d=f.data,threshold=+$('threshold').value
 let n=0,sx=0,sy=0,l=W,r=0,b=0,u=H
 for(let j=0;j<H;j+=2)for(let i=0;i<W;i+=2){
 const k=(j*W+i)*4,hit=d[k]-Math.max(d[k+1],d[k+2])>threshold
 if(hit){n++;sx+=i;sy+=j;l=Math.min(l,i);r=Math.max(r,i);b=Math.max(b,j);u=Math.min(u,j)}
 if(mask)for(const off of [k,k+4,k+W*4,k+W*4+4]){d[off]=hit?199:6;d[off+1]=hit?255:25;d[off+2]=hit?224:32}
 }
 if(mask)c.putImageData(f,0,0)
 const cx=Math.round(sx/n),cy=Math.round(sy/n),ok=n>25
 if(ok){
 if(!paused||drag)trail.push([cx,cy]);if(trail.length>42)trail.shift()
 c.beginPath();trail.forEach(([i,j])=>c.lineTo(i,j));stroke('#d5ffad95',2)
 for(const [i,dx] of [[l-12,1],[r+12,-1]])for(const [j,dy] of [[u-12,1],[b+12,-1]]){c.beginPath();c.moveTo(i+dx*13,j);c.lineTo(i,j);c.lineTo(i,j+dy*13);stroke('#d3ff9f',3)}
 oval(cx,cy,4,4,'#102935');oval(cx,cy,2.5,2.5,'#d3ff9f')
 }else trail=[]
 $('target').textContent=ok?'X '+cx+'   Y '+cy:'Target lost'
 $('heading').textContent=!ok?'Stop':cx<315?'← Steer left':cx>405?'Steer right →':'Forward ↑'
 $('level').textContent=threshold
 }
 function loop(now){
 if(now-last>=33&&container.offsetWidth){
 const dt=Math.min(.06,(now-last)/1000);last=now
 if(!paused)t+=dt
 if(!drag&&!paused){
 const gx=goal?.[0]??360+237*Math.sin(t*.65),gy=goal?.[1]??230+120*Math.sin(t*1.3)
 const da=Math.atan2(gy-y,gx-x)-a;a+=Math.atan2(Math.sin(da),Math.cos(da))*Math.min(1,dt*6)
 const speed=Math.min(180,Math.hypot(gx-x,gy-y)*3)
 x+=Math.cos(a)*speed*dt;y+=Math.sin(a)*speed*dt
 if(goal&&speed<30)goal=null
 if(!rings.length||t-rings.at(-1)[2]>.46){rings.push([x-46*Math.cos(a),y-46*Math.sin(a),t]);rings=rings.slice(-6)}
 }
 if(!paused)render()
 }
 frame=requestAnimationFrame(loop)
 }
 function place(i,j){x=Math.max(66,Math.min(W-66,i));y=Math.max(66,Math.min(H-66,j));goal=null;render()}
 function move(e){let rect=v.getBoundingClientRect();place((e.clientX-rect.left)*W/rect.width,(e.clientY-rect.top)*H/rect.height)}
 v.onpointerdown=e=>{drag=true;v.setPointerCapture(e.pointerId);trail=[];move(e);rings.push([x,y,t])}
 v.onpointermove=e=>{if(drag)move(e)};v.onlostpointercapture=()=>drag=false
 v.onkeydown=e=>{let dir={ArrowLeft:[-18,0],ArrowRight:[18,0],ArrowUp:[0,-18],ArrowDown:[0,18]}[e.key];if(dir){e.preventDefault();place(x+dir[0],y+dir[1])}}
 $('threshold').oninput=render
 $('mask').onclick=()=>{mask=!mask;$('mask').setAttribute('aria-pressed',mask);$('mask').textContent=mask?'Show pond':'Show mask';render()}
 function label(){$('swim').textContent=paused?'Swim':'Pause'}
 $('swim').onclick=()=>{paused=!paused;label()};label();render();frame=requestAnimationFrame(loop)
 return ()=>cancelAnimationFrame(frame)
}
