import {Canvas,useFrame} from '@react-three/fiber'
import {useMemo,useRef} from 'react'
const blocks=[[-3,2,0],[-1.6,3,0],[0,4,0],[1.6,3,0],[3,2,0]]
function World({still}){
  const g=useRef()
  const stars=useMemo(()=>Float32Array.from({length:1800},()=>(Math.random()-.5)*30),[])
  useFrame(({camera,pointer,clock})=>{
    if(still)return
    const s=Math.min(window.scrollY/window.innerHeight,1)
    camera.position.x+=(pointer.x*2-camera.position.x)*.04
    camera.position.y+=(2+pointer.y-s*2-camera.position.y)*.04
    camera.position.z=11-s*4
    camera.lookAt(0,0,0)
    g.current.rotation.y=Math.sin(clock.elapsedTime*.2)*.25
  })
  return <>
    <ambientLight intensity={.6}/><pointLight position={[4,6,5]} intensity={120} color="#39e0ff"/><pointLight position={[-6,2,3]} intensity={80} color="#8b5cf6"/>
    <group ref={g} position={[0,-3.5,-1]}>
      {blocks.map(([x,h,z])=><group key={x} position={[x,h/2,z]}>
        <mesh><boxGeometry args={[1.4,h,1.4]}/><meshStandardMaterial color="#1b3380" metalness={.6} roughness={.3}/></mesh>
        <mesh position={[0,h/2+.3,0]} rotation={[0,Math.PI/4,0]}><coneGeometry args={[1,.6,4]}/><meshStandardMaterial color="#e8c26a"/></mesh>
      </group>)}
      <mesh rotation={[-Math.PI/2,0,0]}><circleGeometry args={[6,48]}/><meshStandardMaterial color="#0c1b52"/></mesh>
    </group>
    <points><bufferGeometry><bufferAttribute attach="attributes-position" args={[stars,3]}/></bufferGeometry><pointsMaterial size={.04} color="#9fdcff"/></points>
  </>
}
export default ({still})=><Canvas dpr={[1,1.5]} camera={{position:[0,2,11]}} frameloop={still?'demand':'always'}><World still={still}/></Canvas>
