import {ArrowUpRight} from 'lucide-react'
import {Book} from './Book'
import type {Chapter} from './Pagination'
import {profile} from './data'

function section(title:string,text:string){
  return <section className={title==='Summary'?'initial':undefined} key={title}><h3>{title}</h3><p>{text}</p></section>
}

const resume:Chapter[]=[
  {
    id:'profile',title:'Profile & education',kind:'Profile',topics:'Data Engineer Intern · Ho Chi Minh City',
    blocks:()=>[
      <div key="name"><h2>Nguyen Tien Dat</h2><strong>Data Engineer Intern</strong><p>Ho Chi Minh City, Vietnam</p></div>,
      section('Summary','I’m a final-year Data Science student with hands-on experience applying big data technologies to real-world datasets. I built a Medallion lakehouse with PySpark and Airflow, from ingestion and data quality checks to dimensional models for analytics and machine learning.'),
      section('Career goal','I’m looking for an internship where I can contribute to reliable data pipelines and learn how teams design systems that scale.'),
      section('Education','Bachelor of Information Technology, Data Science · Ho Chi Minh City University of Industry and Trade (HUIT) · 2023–2027. GPA 3.66/4.00.'),
      section('Academic award','Excellent Academic Scholarship, HUIT · Semester 2, 2024–2025.'),
      section('Languages','English · TOEIC 825'),
      <section key="contact"><h3>Contact</h3><p><a href={'mailto:'+profile.email}>{profile.email}</a></p>
        <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a> · <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></section>,
    ],
  },
  {
    id:'skills',title:'Technical skills',kind:'Skills',topics:'Python · SQL · Spark · Airflow · Kafka',
    blocks:()=>[
      section('Programming & databases','Python, SQL, PostgreSQL and NoSQL databases.'),
      section('Data engineering','Apache Spark, Kafka, Flink, Airflow, Parquet, dbt, Delta Lake and PyArrow.'),
      section('Data architecture','Medallion architecture, ETL and ELT, data quality gates and dimensional modeling.'),
      section('Machine learning','Scikit-learn, PyTorch, Hugging Face, SHAP, feature engineering and natural language processing.'),
      section('APIs & delivery','FastAPI, REST APIs, Docker and Docker Compose.'),
      section('Testing & version control','pytest, Git, GitHub and GitHub Actions.'),
    ],
  },
  {
    id:'selected',title:'Selected projects',kind:'Projects',topics:'Tiki & Lazada · CineMatch',
    blocks:()=>[
      section('Sentiment Analysis of Online Product Reviews on Tiki and Lazada · 2026','In this personal project, I built a PySpark and Delta Lake pipeline for 225,659 Tiki and Lazada reviews. Two Airflow DAGs cover the Bronze, Silver and Gold layers.'),
      section('Quality and storage','I normalized and deduplicated reviews, added quality gates and built a fact table and seven data marts. Delta MERGE supports repeatable reruns, with time travel, schema evolution and Z-ORDER compaction.'),
      section('Sentiment analysis','PhoBERT and Gemini flagged 5,472 potential rating-text conflicts. LinearSVC reached 92.33% accuracy. I delivered a FastAPI dashboard with Docker Compose, pytest and CI.'),
      <div key="reviews"><a href="#reviews">Read the review case study →</a></div>,
      section('CineMatch: Self-Updating Movie & TV Recommendation Platform · 2026','In this personal project, I scheduled daily and weekly Airflow jobs for TMDB and IMDb and loaded MovieLens ratings on demand. The Bronze, Silver and Gold layers in PostgreSQL use Pydantic validation, payload hashes and a quarantine table for rejected records.'),
      section('Catalog history','I built 12 dbt models and 22 data tests, added an SCD Type 2 snapshot and freshness checks, and ran resumable backfills to reach 2,370 embedded titles at the time of this resume.'),
      section('Recommendations','FastAPI combines pgvector HNSW search with item-based collaborative filtering. I packaged the services with Docker Compose and tested them in GitHub Actions.'),
      <div key="cinematch"><a href="#cinematch">Read the CineMatch case study →</a></div>,
    ],
  },
]

export function Resume(){
  return <main className="cv wrap" id="resume">
    <div className="sectionTitle">
      <h1>Resume</h1>
      <div><a href={profile.resume} target="_blank" rel="noreferrer">Open PDF <ArrowUpRight size={16}/></a></div>
    </div>
    <Book chapters={resume} resume/>
  </main>
}