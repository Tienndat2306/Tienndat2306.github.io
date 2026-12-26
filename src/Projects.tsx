import {ArrowUpRight, BriefcaseBusiness} from 'lucide-react'
import {experience, profile} from './data'
import {Book} from './Book'
import {projectChapters} from './Pagination'

// Ordered editorial picks. Adding a chapter does not change the cover.
const highlights=['reviews','cinematch','flink']

export function Projects(){
  return <>
    <section className={experience.length ? 'section workTimeline' : 'section'} id="work">
      <h2><small>Chapter I</small>Work</h2>
      {experience.length ? <ol className="timeline">
        {experience.map(item=><li key={item.company+'-'+item.period}>
          <div className="roleHead">
            <div><h3>{item.role}</h3><strong>{item.company}</strong></div>
            <span>{item.period}{item.location ? ' · '+item.location : ''}</span>
          </div>
          <p>{item.summary}</p>
          {item.stack?.length ? <ul className="stack" aria-label="Tools">{item.stack.map(tool=><li key={tool}>{tool}</li>)}</ul> : null}
        </li>)}
      </ol> : <div className="empty"><BriefcaseBusiness size={24}/><p>Open to a Data Engineering Internship in Ho Chi Minh City.</p></div>}
    </section>
    <section className="section" id="projects">
      <div className="sectionTitle"><h2><small>Chapter II</small>Projects</h2><a href={profile.github} target="_blank" rel="noreferrer">View GitHub <ArrowUpRight size={17}/></a></div>
      <Book chapters={projectChapters} featured={highlights}/>
    </section>
  </>
}
