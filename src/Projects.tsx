import {ArrowUpRight} from 'lucide-react'
import {profile} from './data'
import {Book} from './Book'
import {projectChapters} from './Pagination'

// Ordered editorial picks. Adding a chapter does not change the cover.
const highlights=['reviews','cinematch','flink']

export function Projects(){
  return <section className="section" id="projects">
    <div className="sectionTitle"><h2><small>Chapter I</small>Projects</h2><a href={profile.github} target="_blank" rel="noreferrer">View GitHub <ArrowUpRight size={17}/></a></div>
    <Book chapters={projectChapters} featured={highlights}/>
  </section>
}
