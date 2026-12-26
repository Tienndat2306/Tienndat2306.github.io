import { useEffect, useRef, useState } from 'react'
import { ChevronsLeft, ChevronsRight, ArrowUpRight, BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react'
import { BookPage, useBookLayout, type Chapter } from './Pagination'

type Screen = {chapter:number,block:number,left:number[],right:number[]}

type BookProps={chapters:Chapter[],featured?:string[],resume?:boolean,products?:boolean}
const perSide=3

export function Book({chapters,featured=[],resume=false,products=false}:BookProps){
  function linkedProject(){
    return resume ? -1 : chapters.findIndex(p=>'#'+p.id===location.hash)
  }
  const reader = useRef<HTMLDivElement>(null)
  const touch = useRef<{x:number,y:number}|null>(null)
  const {layout,ruler}=useBookLayout(chapters)
  const compact=layout.columns===1
  const memory=resume?'resume':products?'products':'projects'
  const [selection,select]=useState(()=>{
    const saved=history.state?.[memory]
    if(saved && saved.hash===location.hash){
      const chapter=saved.id==='end'?chapters.length:chapters.findIndex(c=>c.id===saved.id)
      return {chapter,block:Number(saved.block)}
    }
    return {chapter:linkedProject(),block:0}
  })
  const [from,setFrom]=useState<number|null>(null)
  const [anchor,setAnchor]=useState(Math.max(0,Math.min(selection.chapter,chapters.length-1)))
  const capacity=compact || resume ? perSide : 2*perSide
  const group=Math.floor(anchor/capacity)
  const groupCount=Math.ceil(chapters.length/capacity)

  // A bookmark uses the project and first visible block, so resizing retains the reading position.
  const screens:Screen[]=[{chapter:-1,block:0,left:[],right:[]}]
  screens.push({chapter:-1,block:1,left:[],right:[]})
  layout.chapters.forEach((pages,chapter)=>{
    for(let i=0;i<pages.length;i+=layout.columns){
      screens.push({chapter,block:pages[i][0],left:pages[i],right:compact?[]:pages[i+1]??[]})
    }
  })
  const end=screens.length
  screens.push({chapter:chapters.length,block:0,left:[],right:[]})
  const page=Math.max(0,screens.findIndex(s=>s.chapter===selection.chapter &&
    (s.block===selection.block || s.left.includes(selection.block) || s.right.includes(selection.block))))
  const forward=from!==null && page>from
  useEffect(()=>{
    if(from===null)return
    const timeout=setTimeout(()=>setFrom(null),1300)
    return ()=>clearTimeout(timeout)
  },[page,from])

  useEffect(()=>{
    function followLink(){
      const chapter=resume ? -1 : chapters.findIndex(p=>'#'+p.id===location.hash)
      if(chapter>=0 || location.hash==='#'+memory){
        select({chapter,block:0})
        setFrom(null)
        setAnchor(Math.max(0,chapter))
        if(chapter>=0)reader.current?.scrollIntoView({behavior:'instant'})
      }
    }
    if(!resume && linkedProject()>=0)reader.current?.scrollIntoView({behavior:'instant'})
    window.addEventListener('hashchange',followLink)
    return ()=>window.removeEventListener('hashchange',followLink)
  },[resume,chapters,memory])

  function go(n:number){
    if(!screens[n] || n===page)return
    const {chapter,block}=screens[n]
    if(n===0)setAnchor(0)
    else if(chapter>=0 && chapter<chapters.length)setAnchor(chapter)
    setFrom(page)
    select({chapter,block})
    const id=chapter===chapters.length?'end':chapters[chapter]?.id
    history.replaceState({...history.state,[memory]:{hash:location.hash,id,block}},'')
    const el=reader.current
    if(!el)return
    el.focus({preventScroll:true})
    const bounds=el.getBoundingClientRect()
    const header=document.querySelector('header')?.offsetHeight ?? 0
    if(bounds.top<header-1 || bounds.bottom>innerHeight+1){
      el.scrollIntoView({block:'start',behavior:'instant'})
    }
  }

  const start=group*capacity
  const list=chapters.map((item,i)=>({...item,i,number:screens.findIndex(s=>s.chapter===i)}))
  const picks=featured.map(id=>list.find(item=>item.id===id)).filter(item=>item!==undefined).slice(0,3)
  function contentsSide(offset:number){
    const entries=list.slice(start+offset,start+offset+perSide)
    return <div className={'contents directory'+(offset?' continuation':'')}>
      {entries.length>0 && <h3>{offset?'Contents, continued':'Contents'}</h3>}
      {entries.map(item=><button key={item.id} onClick={()=>go(item.number)}>
        <span>{String(item.i+1).padStart(2,'0')}</span>
        <div><small>Chapter {item.i+1} · Page {item.number+1}</small>{item.title}</div>
        <ChevronRight size={18}/>
      </button>)}
      {products && compact && <div className="quickLinks">
        {entries.map(item=><a key={item.id} href={item.url} target="_blank" rel="noreferrer">{item.title}<ArrowUpRight size={14}/></a>)}
      </div>}
      {!offset && groupCount>1 && <div className="indexNav">
        <button aria-label="Previous contents page" disabled={!group} onClick={()=>setAnchor(start-capacity)}><ChevronLeft/></button>
        <small aria-live="polite">{group+1} / {groupCount}</small>
        <button aria-label="Next contents page" disabled={group===groupCount-1} onClick={()=>setAnchor(start+capacity)}><ChevronRight/></button>
      </div>}
    </div>
  }
  const subjects=resume && <div className="contents subjects">
    <h3>At a glance</h3>
    {list.map(item=><button key={item.id} onClick={()=>go(item.number)}>
      <div><small>{item.kind}</small>{item.topics}</div>
    </button>)}
  </div>
  const featuredList=<div className="contents featured">
    <h3>{products?'Explore the apps':'Featured projects'}</h3>
    {picks.map(item=><button key={item.id} onClick={()=>go(item.number)}>
      <div><small>{item.kind}</small>{item.title}</div><ChevronRight size={18}/>
    </button>)}
  </div>
  const launchers=products && <div className="contents directory launchers">
    <h3>Open an app</h3>
    {list.map(item=><a key={item.id} href={item.url} target="_blank" rel="noreferrer">{item.title}<ArrowUpRight size={19}/></a>)}
  </div>
  const cover=<div className="cover">
    <button className="openCover" onClick={()=>go(1)} aria-label={resume?'Open resume':products?'Open product book':'Open project book'}>
      <div className="edition">Nguyen Tien Dat</div>
      <div className="coverTitle">
        {resume ? <>Data<br/><i>Resume</i></> :
          products ? <>Live<br/><i>Products</i></> : <>Portfolio<br/><i>Projects</i></>}
      </div>
      <img className="rose" src="/compass.svg" width={320} height={320} alt=""/>
      <div className="coverNote">Open book <ChevronRight/></div>
    </button>
    {compact && !resume && featuredList}
  </div>
  const closing=<div className="closing">
    <img src="/mark.svg" width={64} height={64} alt=""/>
    <h3>Thanks for reading.</h3>
    <p>Have a question about a pipeline or an opportunity to work together?</p>
    <a href="#contact">Get in touch <ArrowUpRight size={17}/></a>
    {resume||products?<a href="#projects">View projects <ArrowUpRight size={17}/></a>:<a href="#resume">View resume <ArrowUpRight size={17}/></a>}
    <button onClick={()=>go(0)}><RotateCcw size={16}/>Back to cover</button>
  </div>

  function sheet(n:number){
    if(n===0)return compact?[cover]:[resume?subjects:featuredList,cover]
    if(n===1)return compact?[contentsSide(0)]:[contentsSide(0),resume?subjects:products?launchers:contentsSide(perSide)]
    if(n===end)return compact?[closing]:[<div className="endPaper"><i>The End</i><span>Nguyen Tien Dat</span></div>,closing]
    const {chapter,left,right}=screens[n]
    const props={chapter:chapters[chapter],index:chapter}
    return [
      <BookPage {...props} indices={left} right={false}/>,
      right.length ? <BookPage {...props} indices={right} right/> : null,
    ]
  }
  const current=sheet(page)
  const previous=from===null || !screens[from]?null:sheet(from)
  const title=page===0?'Cover':page===end?'The end':chapters[screens[page].chapter]?.title??'Contents'

  return (
      <div ref={reader} className="reader" tabIndex={0} role="region" aria-label={resume?'Resume book':products?'Product book':'Project book'}
        onKeyDown={e=>{
          if(e.key==='Home'||e.key==='End'){
            e.preventDefault()
            go(e.key==='Home'?0:end)
          }
          if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
            e.preventDefault()
            if(!e.repeat)go(page+(e.key==='ArrowRight'?1:-1))
          }
        }}>
        <div className="bookBar">
          <button onClick={()=>go(1)}><BookOpen size={18}/>Contents</button>
          <span>Animation on</span>
          <div className="jumps">
            <button disabled={page===0} aria-label="First page" title="First page (Home)" onClick={()=>go(0)}><ChevronsLeft size={18}/><b>First</b></button>
            <button disabled={page===end} aria-label="Last page" title="Last page (End)" onClick={()=>go(end)}><b>Last</b><ChevronsRight size={18}/></button>
          </div>
        </div>
        {ruler}
        <div className="paper" key={page}
          onTouchStart={e=>{
            const t=e.touches[0]
            touch.current=e.touches.length===1 ? {x:t.clientX,y:t.clientY} : null
          }}
          onTouchEnd={e=>{
            if(!touch.current)return
            const dx=e.changedTouches[0].clientX-touch.current.x
            const dy=e.changedTouches[0].clientY-touch.current.y
            touch.current=null
            if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.5)go(page+(dx<0?1:-1))
          }}>
          {page>1&&page<end&&<div className="ribbon" aria-hidden="true">{String(screens[page].chapter+1).padStart(2,'0')}</div>}
          <div className="spread" role="group" aria-label={title}>
            {current[0]}{current[1]}
          </div>
          {previous && <div className={'turn '+(forward?'forward':'reverse')} inert aria-hidden="true">
            <div className="stationary">{previous[compact||forward?0:1]}</div>
            <div className="leaf" onAnimationEnd={e=>{if(e.target===e.currentTarget)setFrom(null)}}>
              <div className="front">{compact?(forward?previous[0]:current[0]):previous[forward?1:0]}</div>
              {!compact && <div className="back">{current[forward?0:1]}</div>}
            </div>
          </div>}
        </div>
        <div className="pager">
          <button disabled={page===0} onClick={()=>go(page-1)}><ChevronLeft size={18}/>Previous</button>
          <span aria-live="polite" aria-atomic="true"><span className="sr">{title}</span>{page+1} / {end+1}</span>
          {page===end?<button onClick={()=>go(0)}>Restart <RotateCcw size={15}/></button>:
          <button onClick={()=>go(page+1)}>Next<ChevronRight size={18}/></button>}
        </div>
      </div>
  )
}
