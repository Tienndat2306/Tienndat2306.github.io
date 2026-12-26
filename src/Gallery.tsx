import {useEffect, useLayoutEffect, useRef, useState} from 'react'
import {createPortal} from 'react-dom'
import {ChevronLeft, ChevronRight, Expand, X, ZoomIn, ZoomOut, ExternalLink} from 'lucide-react'
import {Architecture, plans} from './Architecture'
import {screens, type Plate} from './screens'

export function gallery(id:string,title:string):Plate[]{
  const images=screens[id]??[{image:id,title,alt:title,caption:'Project overview'}]
  if(!plans[id])return images
  return [{image:id+'-plan',title:'System architecture',alt:title+' architecture',caption:plans[id].caption,plan:id},...images]
}

function Visual({view,original=false}:{view:Plate,original?:boolean}){
  if(view.plan)return <Architecture plan={plans[view.plan]}/>
  return <img src={'/images/'+view.image+(original?'.png':'.webp')} alt={view.alt}/>
}

function Lightbox({items,start,close}:{items:Plate[],start:number,close:()=>void}){
  const modal=useRef<HTMLDialogElement>(null)
  const viewport=useRef<HTMLDivElement>(null)
  const [index,setIndex]=useState(start)
  const [zoom,setZoom]=useState(1)
  const item=items[index]
  useLayoutEffect(()=>{
    const el=modal.current!
    el.showModal()
    return ()=>el.close()
  },[])
  function change(step:number){
    setIndex((index+step+items.length)%items.length)
    setZoom(1)
  }
  useEffect(()=>{
    const box=viewport.current!
    box.scrollTo((box.scrollWidth-box.clientWidth)/2,(box.scrollHeight-box.clientHeight)/2)
  },[zoom,index])
  return createPortal(<dialog className="lightbox" ref={modal} aria-label="Project gallery"
    onCancel={close} onClick={e=>{if(e.target===modal.current)close()}}
    onKeyDown={e=>{
      e.stopPropagation()
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
        e.preventDefault()
        change(e.key==='ArrowLeft'?-1:1)
      }
      if(e.key==='+'||e.key==='=')setZoom(Math.min(4,zoom+.5))
      if(e.key==='-')setZoom(Math.max(1,zoom-.5))
    }}>
    <div className="galleryBar">
      <button aria-label="Previous image" onClick={()=>change(-1)}><ChevronLeft/></button>
      <span>{index+1} / {items.length}</span>
      <button aria-label="Next image" onClick={()=>change(1)}><ChevronRight/></button>
      <button aria-label="Zoom out" disabled={zoom===1} onClick={()=>setZoom(zoom-.5)}><ZoomOut/></button>
      <button aria-label="Reset zoom" onClick={()=>setZoom(1)}>{zoom*100}%</button>
      <button aria-label="Zoom in" disabled={zoom===4} onClick={()=>setZoom(zoom+.5)}><ZoomIn/></button>
      {!item.plan&&<a aria-label="Open original image in new tab" href={'/images/'+item.image+'.png'} target="_blank" rel="noreferrer"><ExternalLink/></a>}
      <button aria-label="Close gallery" onClick={close}><X/></button>
    </div>
    <div className="magnifier" ref={viewport} tabIndex={0} aria-label="Zoomable image" role="region">
      <div style={{width:zoom*100+'%',height:zoom*100+'%'}}><Visual view={item} original/></div>
    </div>
    <div className="legend" aria-live="polite"><strong>{item.title}</strong> {item.caption}</div>
  </dialog>,document.body)
}

export function Illustration({items,index,measuring}:{items:Plate[],index:number,measuring:boolean}){
  const [open,setOpen]=useState(false)
  const view=items[index]
  const offset=items[0].plan?1:0
  return <figure>
    <button type="button" className="enlarge" aria-label={'Enlarge '+view.title} aria-haspopup="dialog" onClick={()=>setOpen(true)}>
      {!measuring && <Visual view={view}/>}
      <Expand className="expand" size={22} aria-hidden="true"/>
    </button>
    <figcaption><strong><span>{view.plan?'Diagram':'Fig. '+(index+1-offset)+' / '+(items.length-offset)}</span>{view.title}</strong>{view.caption}</figcaption>
    {open&&<Lightbox items={items} start={index} close={()=>setOpen(false)}/>}
  </figure>
}