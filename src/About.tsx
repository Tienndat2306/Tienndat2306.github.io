import { CodeXml, Database, Zap, Workflow, Layers3, Boxes, RadioTower, Waves, Network, BrainCircuit, Container, GitBranch } from 'lucide-react'

const tools = [
  ['Python', CodeXml, '#2563a7'], ['SQL', Database, '#087e92'],
  ['PySpark', Zap, '#c45817'], ['Airflow', Workflow, '#038576'],
  ['Delta Lake', Layers3, '#216abe'], ['dbt', Boxes, '#d24c33'],
  ['Kafka', RadioTower, '#384760'], ['Flink', Waves, '#bc3374'],
  ['PostgreSQL', Network, '#336791'], ['PyTorch', BrainCircuit, '#cc4822'],
  ['Docker', Container, '#126ada'], ['Git', GitBranch, '#cc4822'],
] as const

export function About(){
  return <section id="about" className="section about">
    <div>
      <h2><small>Chapter III</small>About me</h2>
      <p>I'm Dat, a final-year Information Technology student specializing in Data Science at Ho Chi Minh City University of Industry and Trade (HUIT), class of 2027.</p>
      <p>I'm interested in what happens to data between collection and a decision. For my review dashboard, I traced disagreements between star ratings and written feedback. For CineMatch, I tracked how a changing catalog affects recommendations.</p>
      <p>I like building pipelines I can rerun and check. That means keeping the original records, testing transformations and evaluating models on data they haven't seen.</p>
    </div>
    <div><h3>Tools I use</h3>
      <ul className="toolGrid">{tools.map(([name,Icon,color])=>
        <li key={name}><Icon size={24} color={color} aria-hidden="true"/>{name}</li>
      )}</ul>
    </div>
  </section>
}