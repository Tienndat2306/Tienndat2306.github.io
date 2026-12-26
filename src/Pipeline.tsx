import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useRef } from 'react'
import { Group, Vector3 } from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

type Props = {active:number, choose:(i:number)=>void}
const colors = ['#862e28','#347369','#ae732d','#42695c']
const white = '#ffe6ac'
const plate = new RoundedBoxGeometry(2.05,.28,2.05,4,.12)
const layer = new RoundedBoxGeometry(1.55,.25,1.55,4,.1)
const bar = new RoundedBoxGeometry(.36,1,.55,3,.06)
const points = [new Vector3(0,1.95,0), new Vector3(-.76,.87,0), new Vector3(.76,.87,0),new Vector3(0,.67,.74),new Vector3(0,.71,-.74)]
function Line({a,b,r,color}:{a:Vector3,b:Vector3,r:number,color:string}){
  const v=b.clone().sub(a)
  return <mesh position={a.clone().lerp(b,.5)} onUpdate={m=>m.quaternion.setFromUnitVectors(new Vector3(0,1,0),v.normalize())}>
    <cylinderGeometry args={[r,r,a.distanceTo(b),20]}/><meshStandardMaterial color={color}/>
  </mesh>
}
function Shape({i}:{i:number}){
  const color=colors[i]
  if(i===0) return <>{[0,1,2].map(n=><group key={n} position-y={.62+n*.48}>
    <mesh><cylinderGeometry args={[.77,.77,.45,64]}/><meshStandardMaterial color={color} metalness={.32} roughness={.34}/></mesh>
    <mesh position-y={.22}><cylinderGeometry args={[.765,.765,.045,64]}/><meshStandardMaterial color={n===2?'#c78057':white}/></mesh>
    <mesh position={[-.32,0,.705]}><sphereGeometry args={[.055]}/><meshBasicMaterial color="white"/></mesh>
  </group>)}</>
  if(i===1) return <group rotation-y={Math.PI/4}>{[0,1,2].map(n=><mesh key={n} geometry={layer} position-y={.58+n*.45}>
    <meshStandardMaterial color={['#153f38',color,'#82a28a'][n]} metalness={.32} roughness={.34}/>
  </mesh>)}</group>
  if(i===2) return <>{points.map((p,n)=><group key={n}>
    <mesh position={p}><sphereGeometry args={[.235,32,24]}/><meshStandardMaterial color={color} metalness={.45} roughness={.28}/></mesh>
    {points.slice(n+1).map((q,j)=><Line key={j} a={p} b={q} r={.047} color="#86521d"/>)}
  </group>)}</>
  return <group rotation-y={-.55}>{[.65,1.15,1.76].map((h,n)=><mesh key={n} geometry={bar} position={[(n-1)*.51,.33+h/2,0]} scale-y={h}>
    <meshStandardMaterial color={['#9caa78','#537962','#20493e'][n]}/>
  </mesh>)}</group>
}
// Replay one short burst on selection, then let the demand renderer sleep.
function Flow({a,b}:{a:Vector3,b:Vector3}){
  const trail=useRef<Group>(null)
  const progress=useRef(0)
  useFrame(({invalidate},dt)=>{
    if(!trail.current || progress.current>=1)return
    progress.current=Math.min(1,progress.current+Math.min(dt,.05)*.72)
    const t=progress.current
    trail.current.position.lerpVectors(a,b,.23+.54*t)
    trail.current.scale.setScalar(Math.sin(t*Math.PI))
    invalidate()
  })
  return <group ref={trail}>
    <mesh><sphereGeometry args={[.13,16,12]}/><meshBasicMaterial color="#ffffff"/></mesh>
    <mesh><sphereGeometry args={[.23,16,12]}/><meshBasicMaterial color="#ffb825" transparent opacity={.4}/></mesh>
  </group>
}

function Stage({i,active,choose}:Props & {i:number}){
  const node=useRef<Group>(null)
  useFrame(({invalidate},dt)=>{
    if(!node.current)return
    const target=active===i?.21:0
    const delta=target-node.current.position.y
    if(Math.abs(delta)<.001)return
    node.current.position.y+=matchMedia('(prefers-reduced-motion:reduce)').matches?delta:delta*Math.min(1,dt*12)
    invalidate()
  })
  return <group position={[(i-1.5)*3,-.63,i%2?-1.5:1.5]}
    onClick={e=>{e.stopPropagation();choose(i)}}
    onPointerOver={e=>{e.stopPropagation();document.body.style.cursor='pointer'}}
    onPointerOut={()=>{document.body.style.cursor=''}}>
    {active===i && <group rotation-x={-Math.PI/2} position-y={-.36}>
      <mesh><ringGeometry args={[1.42,1.47,64]}/><meshBasicMaterial color={colors[i]} transparent opacity={.62}/></mesh>
      <mesh><ringGeometry args={[1.47,1.69,64]}/><meshBasicMaterial color={colors[i]} transparent opacity={.1}/></mesh>
    </group>}
    <group rotation-y={Math.PI/4}>
      <mesh geometry={plate} position-y={-.18}><meshStandardMaterial color="#825630"/></mesh>
      <mesh geometry={plate} scale-y={.55}><meshStandardMaterial color={active===i?'#b98a31':colors[i]}/></mesh>
      <mesh geometry={plate} position-y={.16}><meshStandardMaterial color={active===i?'#f4d07b':white}/></mesh>
    </group>
    <group ref={node}><Shape i={i}/></group>
  </group>
}
function Assembly(props:Props){
  const width=useThree(s=>s.viewport.width)
  return <group scale={width/12.6}>
    {[0,1,2].map(i=>{
      const a=new Vector3((i-1.5)*3,-.6,i%2?-1.5:1.5)
      const b=new Vector3(a.x+3,a.y,-a.z)
      return <group key={i}>
        {!matchMedia('(prefers-reduced-motion:reduce)').matches && <Flow key={props.active} a={a} b={b}/>}
        <Line a={a} b={b} r={.115} color="#93541e"/>
        <Line a={a.clone().setY(-.51)} b={b.clone().setY(-.51)} r={.035} color={white}/>
        {[.4,.6].map(t=><mesh key={t} position={a.clone().lerp(b,t)}><sphereGeometry args={[.153]}/><meshStandardMaterial color="#875b2b"/></mesh>)}
      </group>
    })}
    {colors.map((c,i)=><Stage key={c} i={i} {...props}/>)}
  </group>
}
export default function Pipeline(props:Props){
  return <Canvas orthographic camera={{position:[0,6,9],zoom:45,near:.1,far:100}} dpr={[1,2]} frameloop="demand"
    fallback={<img className="preview" alt="" src="/images/pipeline.webp" width={1070} height={628}/>}>
    <hemisphereLight args={['#ffffff','#f6cc8c',1.65]}/>
    <directionalLight position={[-4,7,3]} intensity={2.1}/>
    <directionalLight position={[3,4,-5]} intensity={1.4}/>
    <Assembly {...props}/>
  </Canvas>
}