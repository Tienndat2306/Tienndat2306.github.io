import {ArrowUpRight, BriefcaseBusiness} from 'lucide-react'
import {profile} from './data'
import {Book} from './Book'
import {projectChapters} from './Pagination'

// Ordered editorial picks. Adding a chapter does not change the cover.
const highlights=['reviews','cinematch','flink']

export function Projects(){
  return <>
    <section className="section" id="work">
      <h2><small>Chapter I</small>Work</h2>
      <div className="empty"><BriefcaseBusiness size={24}/><p>Open to a Data Engineering Internship in Ho Chi Minh City · Final-year Data Science student at HUIT (GPA 3.66/4.00, TOEIC 825).</p></div>
    </section>
    <section className="section" id="projects">
      <div className="sectionTitle"><h2><small>Chapter II</small>Projects</h2><a href={profile.github} target="_blank" rel="noreferrer">View GitHub <ArrowUpRight size={17}/></a></div>
      <Book chapters={projectChapters} featured={highlights}/>
    </section>
  </>
}
