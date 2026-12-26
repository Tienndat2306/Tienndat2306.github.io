import {useLayoutEffect, useRef, useState, type ReactElement} from 'react'
import {ArrowUpRight, Github} from 'lucide-react'
import {projects, profile} from './data'
import {gallery, Illustration} from './Gallery'

export type Chapter = {
  id:string
  title:string
  kind:string
  topics?:string
  project?:boolean
  url?:string
  blocks:(measuring:boolean)=>ReactElement[]
}

type Project = typeof projects[number]

function blocks(p:Project, measuring=false){
  const steps=[...p.steps, ['Results',p.result], ['Limitations',p.limit]].map(([title,body],i)=>
    <section key={i}><h3>{title}</h3><p>{body}</p></section>
  )
  const views=gallery(p.image,p.title)
  return [
    <div key="intro">
      <strong className="metric">{p.metric}</strong>
      <ul className="stack" aria-label="Tools">{p.stack.split(' · ').map(tool=><li key={tool}>{tool}</li>)}</ul>
      <a href={profile.github+'/'+p.repo} target="_blank" rel="noreferrer"><Github size={16}/>View on GitHub <ArrowUpRight size={15}/></a>
    </div>,
    <div key="problem"><strong>{p.problem}</strong></div>,
    <div className="initial" key="method"><p>{p.method}</p></div>,
    ...views.map((view,i)=><Illustration key={view.image} items={views} index={i} measuring={measuring}/>),
    ...steps,
  ]
}

export const projectChapters:Chapter[]=projects.map(p=>({
  id:p.image, title:p.title, kind:p.kind, project:true,
  blocks:measuring=>blocks(p,measuring),
}))

function label(chapter:Chapter,index:number,first=true){
  if(chapter.project){
    const Heading=first?'h2':'div'
    return <Heading className="chapterName"><span>Chapter {index+1} · </span>{chapter.title}</Heading>
  }
  return <small>Chapter {index+1} · {chapter.kind}</small>
}

// Find the minimum page count, then balance the heights without splitting headings from text.
function paginate(parts:Element[], available:number, columns:number){
  // Dynamic programming minimizes unused space while keeping the reading order.
  const heights=parts.map(el=>el.getBoundingClientRect().height)
  const count=heights.length
  const cost=Array.from({length:count+1},()=>Array<number>(count+1).fill(Infinity))
  const split=cost.map(row=>row.slice())
  cost[0][0]=0
  const pages:number[][]=[]
  for(let n=1;n<=count;n++){
    for(let end=n;end<=count;end++){
      let height=0, figures=0
      for(let start=end-1;start>=n-1;start--){
        if(parts[start].tagName==='FIGURE' && ++figures>1)break
        height+=heights[start]
        // One unusually long block may expand the paper instead of clipping text.
        if(height>available && start<end-1)break
        const score=cost[n-1][start]+(available-height)**2
        if(score<cost[n][end]){
          cost[n][end]=score
          split[n][end]=start
        }
      }
    }
    if((n%columns===0 || n===count) && Number.isFinite(cost[n][count])){
      let end=count
      for(let k=n;k>0;k--){
        const start=split[k][end]
        pages.unshift(Array.from({length:end-start},(_,i)=>start+i))
        end=start
      }
      break
    }
  }
  return pages
}

type Layout = {columns:number, chapters:number[][][]}

export function useBookLayout(chapters:Chapter[]){
  const probe=useRef<HTMLDivElement>(null)
  const [layout,setLayout]=useState<Layout>({columns:1,chapters:[]})
  useLayoutEffect(()=>{
    const box=probe.current!
    function measure(){
      const columns=matchMedia('(max-width:959px)').matches?1:2
      const pages=Array.from(box.children,chapter=>{
        const parts=Array.from(chapter.children)
        const heading=parts.shift()!
        const available=box.clientHeight-2*parseFloat(getComputedStyle(box).paddingTop)-heading.getBoundingClientRect().height-2
        return paginate(parts,available,columns)
      })
      setLayout({columns,chapters:pages})
    }
    const observer=new ResizeObserver(measure)
    observer.observe(box)
    for(const child of box.children)observer.observe(child)
    measure()
    return ()=>observer.disconnect()
  },[chapters])
  // Reserve the exact figure box without loading screenshots for unopened chapters.
  const ruler=<div className="ruler" ref={probe} inert aria-hidden="true">
    {chapters.map((p,i)=><div className="typeset" key={p.id}>{label(p,i)}{p.blocks(true)}</div>)}
  </div>
  return {layout,ruler}
}

export function BookPage({chapter,index,indices,right}:{chapter:Chapter,index:number,indices:number[],right:boolean}){
  const parts=chapter.blocks(false)
  return <div className={'typeset page '+(right?'analysis':'overview')}>
    {label(chapter,index,indices[0]===0)}
    {indices.map(i=>parts[i])}
  </div>
}
