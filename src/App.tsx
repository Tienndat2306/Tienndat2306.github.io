import { Component, lazy, Suspense, useLayoutEffect, useState, type ReactNode } from 'react'
import { ArrowDown, ArrowUp, ArrowUpRight, Box, Check, ChevronLeft, ChevronRight, Copy, FileText, Github, Linkedin, Mail, MapPin, Database, Layers3, Boxes, ChartColumn } from 'lucide-react'
import { Resume } from './Resume'
import { Products, productChapters } from './Products'
import { Projects } from './Projects'
import { About } from './About'
import { profile, stages } from './data'

const Pipeline = lazy(() => import('./Pipeline'))
const icons = [Database, Layers3, Boxes, ChartColumn]

class SceneBoundary extends Component<{children:ReactNode, fallback:ReactNode}, {failed:boolean}> {
  state = {failed:false}
  static getDerivedStateFromError() { return {failed:true} }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

function PipelineDemo() {
  const [active, choose] = useState(0)
  const [supported] = useState(() => typeof WebGL2RenderingContext !== 'undefined')
  const [enabled, enable] = useState(() => matchMedia('(min-width:960px) and (prefers-reduced-motion:no-preference)').matches)
  const Icon = icons[active]
  const preview = <img className="preview" src="/images/pipeline.webp" width={1070} height={628} alt="" />
  return <section className="demo" aria-label="My data engineering workflow">
    <div className="tools">
      <span><i>Fig. I</i> How I build data pipelines</span>
      {supported ? <button onClick={()=>enable(!enabled)}><Box size={16}/>{enabled?'Hide':'Show'} 3D</button> : <span>Static view</span>}
    </div>
    <div className="diagram">
      <div className="scene" aria-hidden="true">
        {supported && enabled ? <SceneBoundary fallback={preview}>
          <Suspense fallback={preview}><Pipeline active={active} choose={choose}/></Suspense>
        </SceneBoundary> : preview}
      </div>
      <div className="stages" role="group" aria-label="Pipeline stages">
        {stages.map((stage,i)=><button key={stage.name} aria-pressed={active===i} onClick={()=>choose(i)}>{stage.name}</button>)}
      </div>
    </div>
    <div className="info">
      <div className="infoTop">
        <span><Icon size={20}/> {stages[active].title} <small>0{active+1} / 04</small></span>
        <div>
          <button aria-label="Previous stage" onClick={()=>choose((active+3)%4)}><ChevronLeft/></button>
          <button aria-label="Next stage" onClick={()=>choose((active+1)%4)}><ChevronRight/></button>
        </div>
      </div>
      <div aria-live="polite"><p key={active}>{stages[active].text}</p></div>
      <ul className="stack">{stages[active].tools.map(tool=><li key={tool}>{tool}</li>)}</ul>
    </div>
  </section>
}

function CopyEmail({email}:{email:string}){
  const [copied,setCopied]=useState(false)
  async function copy(){
    try{
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(()=>setCopied(false),2000)
    }catch{
      window.location.href='mailto:'+email
    }
  }
  return <button type="button" className="copyEmail" onClick={copy} aria-live="polite">
    {copied ? <><Check size={15}/>Copied</> : <><Copy size={15}/>Copy email</>}
  </button>
}

function Header({reading,products}:{reading:boolean,products:boolean}){
  return <header>
    <div className="wrap bar">
      <a className="brand" href="#main"><img src="/mark.svg" width={64} height={64} alt=""/>Nguyen Tien Dat</a>
      <nav aria-label="Main">
        <a href="#work">Work</a>
        <a href="#projects">Projects</a>
        <a href="#products" aria-current={products?"location":undefined}>Products</a>
        <a href="#about">About</a>
        <a className="resume" href="#resume" aria-current={reading?"page":undefined}><FileText size={16}/>Resume</a>
        <a href="#contact">Contact</a>
      </nav>
    </div>
  </header>
}

export default function App(){
  const [hash,setHash]=useState(()=>location.hash)
  const reading=hash==='#resume'
  const products=hash==='#products'||productChapters.some(p=>'#'+p.id===hash)
  useLayoutEffect(()=>{
    const change=()=>setHash(location.hash)
    window.addEventListener('hashchange',change)
    return ()=>window.removeEventListener('hashchange',change)
  },[])
  useLayoutEffect(()=>{
    document.title=products?'Live Products | Nguyen Tien Dat':reading?'Resume | Nguyen Tien Dat':'Nguyen Tien Dat | Data Engineering Portfolio'
    const position=()=>{
      if(reading || !location.hash || location.hash==='#main') window.scrollTo({top:0,behavior:'instant'})
      else document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})
    }
    position()
    const frame=requestAnimationFrame(position)
    return ()=>cancelAnimationFrame(frame)
  },[reading,products,hash])
  return <>
    <a className="skip" href={reading?"#resume":"#main"}>Skip to content</a>
    <Header reading={reading} products={products}/>
    {reading ? <Resume/> : <>
    <main id="main">
      <div className="wrap hero">
        <div className="intro">
          <div className="status"><i/> Open to internships</div>
          <h1>I build <em>data pipelines</em> for analytics and machine learning.</h1>
          <p>I'm Dat, a final-year Data Science student at HUIT in Ho Chi Minh City. I'm looking for a Data Engineering internship focused on batch and streaming pipelines.</p>
          <div className="actions">
            <a className="primary" href="#projects">View projects <ArrowDown size={18}/></a>
            <a className="secondary" href="#resume"><FileText size={18}/>View resume</a>
          </div>
          <div className="social"><a href={profile.github} target="_blank" rel="noreferrer"><Github/>GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin/>LinkedIn</a><a href={'mailto:'+profile.email}><Mail/>Email</a></div>
        </div>
        <PipelineDemo/>
      </div>
      <div className="wrap">
        <Projects/>
        <Products/>
        <About/>
      </div>
    </main>
    <footer id="contact"><div className="wrap section">
      <div className="sectionTitle"><h2><small>Chapter V</small>Get in touch</h2><a href="#main" aria-label="Back to top"><ArrowUp/></a></div>
      <p>Interested in discussing a data engineering internship or one of my projects?</p>
      <div className="actions">
        <a href={'mailto:'+profile.email}><Mail size={18}/>{profile.email}</a>
        <CopyEmail email={profile.email}/>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16}/></a>
        <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16}/></a>
      </div>
      <span><MapPin size={16}/> Ho Chi Minh City, Vietnam</span>
    </div></footer>
    </>}
  </>
}