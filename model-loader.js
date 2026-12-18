function modelBytes(s){
 if(Uint8Array.fromBase64)return Uint8Array.fromBase64(s)
 const raw=atob(s),bytes=new Uint8Array(raw.length)
 for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
 return bytes
}
// Data scripts also work when opened directly from disk. Decompress once per model.
async function loadVisualModel(key){
 const [layout,meta,hulls,encoded]=window[key+'Data']
 delete window[key+'Data']
 const compressed=modelBytes(encoded)
 const stream=new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip'))
 const buffer=await new Response(stream).arrayBuffer(),geometries={}
 for(const [name,[offset,count,indices]] of Object.entries(meta)){
  const g=new THREE.BufferGeometry()
  g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(buffer,offset,count*3),3))
  g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(buffer,offset+count*12,count*3),3))
  const Index=count<=65535?Uint16Array:Uint32Array
  g.setIndex(new THREE.BufferAttribute(new Index(buffer,offset+count*24,indices),1))
  if(hulls[name])g.userData.support=hulls[name].flat()
  geometries[name]=g
 }
 return [layout,geometries]
}
function assembleG1(layout,geometries,scene,createMesh){
 const pieces=[]
 for(const [i,dark,name,p,[w,x,y,z]] of layout){
  const group=new THREE.Group(),mesh=createMesh(geometries[name],dark,name)
  mesh.position.fromArray(p);mesh.quaternion.set(x,y,z,w).normalize()
  group.add(mesh);scene.add(group);pieces.push([group,i])
 }
 return pieces
}
