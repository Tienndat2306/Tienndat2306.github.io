import {useId} from 'react'

type Box = [x:number, y:number, title:string, detail:string, width?:number]
type Plan = {caption:string, boxes:Box[], arrows:string[]}

// Coordinates are box centres. The three standard columns are 112, 360 and 608.
export const plans: Record<string, Plan> = {
  reviews: {
    caption:'The first Airflow DAG checks Silver data. The second compares two training pipelines before scoring reviews and building Gold marts.',
    boxes:[
      [112,58,'Bronze','Tiki + Lazada'],
      [360,58,'Silver','PySpark ETL'],
      [608,58,'Quality gate','Validate Silver'],
      [608,202,'Text split','Train / test'],
      [360,202,'Train models','sklearn + MLlib'],
      [112,202,'Evaluation','Macro-F1'],
      [112,346,'Gold','Score reviews'],
      [360,346,'Seven marts','Trend analysis'],
      [608,346,'FastAPI','Dashboard'],
    ],
    arrows:['M216 58H250','M464 58H498','M608 104V150','M504 202H470','M256 202H222','M112 248V294','M216 346H250','M464 346H498'],
  },
  cinematch: {
    caption:'Airflow refreshes the catalog. MovieLens ratings feed item similarity separately. FastAPI combines both signals when ranking titles.',
    boxes:[
      [112,58,'TMDB + IMDb','Airflow'],
      [360,58,'PostgreSQL','Pydantic checks'],
      [608,58,'Quarantine','Rejected records'],
      [360,202,'dbt','Marts + SCD 2'],
      [112,202,'MiniLM','pgvector HNSW'],
      [608,202,'MovieLens','Ratings'],
      [608,346,'Item similarity','Item-based CF'],
      [300,346,'FastAPI','Hybrid ranking',376],
    ],
    arrows:['M216 58H250','M464 58H498','M360 104V150','M256 202H222','M112 248V275H185V294','M608 248V294','M504 346H494'],
  },
  flink: {
    caption:'Flink groups simulated events by account. Three detection branches merge into one alert stream for CSV evaluation and Kafka monitoring.',
    boxes:[
      [360,54,'Simulated transactions','Event time · 5 s watermark delay',460],
      [112,198,'R1 + R3','Keyed state'],
      [360,198,'R2','10 s windows'],
      [608,198,'R4','Flink CEP'],
      [112,346,'CSV','Evaluation'],
      [360,346,'Union','All alerts'],
      [608,346,'Kafka','Live dashboard'],
    ],
    arrows:['M360 100V126H112V146','M360 100V146','M360 126H608V146','M112 244V271H304V294','M360 244V294','M608 244V271H416V294','M256 346H222','M464 346H498'],
  },
  deepfake: {
    caption:'Both scan modes use the same encoder and Transformer. Deep Scan averages three clip scores. Grad-CAM highlights regions for review.',
    boxes:[
      [112,58,'OpenCV','Sample frames'],
      [360,58,'BlazeFace','Align faces'],
      [608,58,'Input clip','10 face crops'],
      [608,202,'EfficientNet','B4 encoder'],
      [360,202,'Transformer','4 layers · 8 heads'],
      [112,202,'Clip score','Fake probability'],
      [236,346,'Fast Scan or Deep Scan','One clip or mean of three',450],
      [608,346,'Flask','Scan report'],
    ],
    arrows:['M216 58H250','M464 58H498','M608 104V150','M504 202H470','M256 202H222','M112 248V294','M461 346H498'],
  },
  scout: {
    caption:'Choose a position, league and scouting question before scaling the features. Each run uses one of three clustering methods.',
    boxes:[
      [112,58,'FotMob','Selenium → CSV'],
      [360,58,'Role filters','League + minutes'],
      [608,58,'Features','RobustScaler'],
      [112,202,'K-Means','Centroids'],
      [360,202,'DBSCAN','Density + noise'],
      [608,202,'GMM','Probabilities'],
      [236,346,'Flask API','Groups + model scores',370],
      [608,346,'Chart.js','Player profiles'],
    ],
    arrows:['M216 58H250','M464 58H498','M608 104V130H112V150','M360 130V150','M608 104V150','M112 248V294','M320 248V294','M608 248V274H390V294','M421 346H498'],
  },
}

export function Architecture({plan}:{plan:Plan}){
  const arrow=useId()
  return <svg role="img" aria-label={plan.caption} viewBox="0 0 720 404" width="100%" height="100%">
    <defs>
      <marker id={arrow} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
        <path fill="#823b25" d="M0 0L6 3L0 6Z"/>
      </marker>
    </defs>
    <g stroke="#823b25" strokeWidth="2.6" fill="none">
      {plan.arrows.map(path=><path key={path} d={path} markerEnd={'url(#'+arrow+')'}/>)}
    </g>
    {plan.boxes.map(([x,y,title,detail,w=208])=>
      <g key={title} transform={'translate('+x+' '+y+')'} textAnchor="middle" fontFamily="Georgia,serif">
        <rect x={-w/2} y="-46" width={w} height="92" rx="6" fill="#fff3d6" stroke="#744324" strokeWidth="2"/>
        <rect x={-w/2+5} y="-41" width={w-10} height="82" rx="3" fill="none" stroke="#bb9053"/>
        <text y="-6" fontSize="23" fontWeight="bold" fill="#74241f">{title}</text>
        <text y="24" fontSize="20" fill="#382319">{detail}</text>
      </g>)}
  </svg>
}
