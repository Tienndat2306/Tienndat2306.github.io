export const profile = {
  github: 'https://github.com/Tienndat2306',
  linkedin: 'https://www.linkedin.com/in/ngtiendat2306',
  email: 'datnguyen23062005@gmail.com',
  resume: '/resume/Nguyen-Tien-Dat-Resume.pdf',
}

export type WorkEntry = {
  role: string
  company: string
  period: string
  location?: string
  summary: string
  stack?: string[]
}

// Add roles here (newest first) to automatically render a work timeline in Chapter I.
// Example:
// {
//   role: 'Data Engineer Intern',
//   company: 'Company A',
//   period: 'Jun 2026 – Present',
//   location: 'Ho Chi Minh City',
//   summary: 'Built PySpark and dbt pipelines for daily reporting marts.',
//   stack: ['Python', 'PySpark', 'dbt'],
// }
export const experience: WorkEntry[] = []

export const stages = [
  { name: 'Ingest', title: 'Keep the source traceable', tools: ['Python', 'Kafka', 'Airflow'], text: 'I collect API responses, files and event streams. I keep a raw copy with its source and arrival time so I can replay a batch or trace an unexpected value.' },
  { name: 'Transform', title: 'Catch bad data early', tools: ['PySpark', 'Delta Lake', 'dbt'], text: 'I check schemas, standardize values and remove duplicates. I set aside records that fail validation so I can inspect them without blocking the rest of the pipeline.' },
  { name: 'Model', title: 'Design around the question', tools: ['SQL', 'PostgreSQL', 'dbt'], text: 'I decide what one row represents before joining tables. I use facts for measurements and dimensions for context, then test the keys to catch double counting.' },
  { name: 'Serve', title: 'Make results usable', tools: ['FastAPI', 'Docker', 'pytest'], text: 'I turn the same trusted tables into dashboard metrics and API responses. I test what reaches the user, including how the API handles missing data.' },
]

export const projects = [
  {
    title: 'E-commerce Sentiment Intelligence',
    kind: 'Batch processing',
    repo: 'Sentiment_Analysis_of_Online_Product_Reviews',
    steps: [
      ['From raw reviews to marts', 'Two Airflow workflows organize the pipeline. Bronze preserves 225,659 reviews. In Silver, PySpark normalizes Unicode while keeping emojis, validates schemas and removes duplicates. Gold combines a review fact table with seven marts, including product quality trends and repeat purchases.'],
      ['Safe reruns', 'Delta Lake MERGE uses the marketplace and review ID together as a key. This lets me replay an input without inserting the same review twice. Table history supports rollback, and compaction combines small files while Z-ORDER groups related values.'],
      ['Text evaluation', 'I removed duplicate texts before the split, leaving 50,472 training examples and 12,618 test examples. I used macro-F1 to give each sentiment class equal weight despite the prevalence of positive reviews.'],
    ],
    image: 'reviews',
    stack: 'PySpark · Delta Lake · Airflow · FastAPI',
    metric: '225,659 reviews · 7 data marts',
    problem: 'How often does a high star rating hide a complaint?',
    method: 'I built a Bronze, Silver and Gold lakehouse with Silver quality checks and repeatable Delta MERGE operations. I used PhoBERT and Gemini to flag differences between ratings and text.',
    result: 'Of 69,113 reviews with usable text, 5,472 had a potential rating conflict. On a separate sentiment classification task, LinearSVC reached 92.33% accuracy and 0.7845 macro-F1 on 12,618 held-out texts.',
    limit: 'A flagged review needs human interpretation. Accuracy alone can hide errors on less common sentiment classes.',
  },
  {
    title: 'CineMatch',
    kind: 'Analytics engineering',
    steps: [
      ['Keeping the warehouse current', 'Airflow runs daily TMDB updates and weekly reference imports. Payload hashes identify changes. Pydantic checks incoming records before they enter the PostgreSQL warehouse. Rejected payloads stay available for inspection.'],
      ['Testing the data', 'Twelve dbt models transform the catalog. The 22 tests cover unique keys, missing values, relationships, allowed values and plausible release dates. Freshness checks catch late source updates.'],
      ['Finding similar titles', 'I use a multilingual MiniLM model to encode descriptions into 384 dimensions. A text hash lets me skip unchanged descriptions. A pgvector HNSW index retrieves similar titles, while item-based collaborative filtering uses rating patterns.'],
    ],
    repo: 'CineMatch', image: 'cinematch',
    stack: 'Airflow · dbt · PostgreSQL · pgvector',
    metric: '12 dbt models · 22 data tests',
    problem: 'How can a movie catalog stay current without losing its history?',
    method: 'Airflow schedules TMDB and IMDb updates. I load MovieLens ratings on demand for item similarity and offline evaluation. Invalid records go to quarantine. An SCD Type 2 snapshot tracks changes in movie status.',
    result: 'FastAPI serves hybrid recommendations. On a chronological 80/20 MovieLens split with 196 test users, hybrid Recall@10 was 0.0625, compared with 0.0535 for popularity and 0.0627 for item-based filtering.',
    limit: 'The hybrid model did not improve recall over item-based filtering. New releases lack ratings, so content similarity drives recommendations when all candidates are new.',
  },
  {
    title: 'Real-Time Fraud Detection',
    kind: 'Stream processing',
    steps: [
      ['Handling late events', 'Flink groups transactions by account and uses event timestamps. A five-second watermark allowance accommodates out-of-order arrivals. Alerts go to Kafka for monitoring and CSV for evaluation.'],
      ['Four detection rules', 'The rules look for a small probe followed by a large transaction, a burst of transactions, unusual spending relative to account history and a three-step sequence. Flink CEP matches the last pattern across multiple events.'],
      ['Testing state and timing', 'Stateful tests check timer behavior, watermark progression and isolation between accounts. The dashboard shows alert volume over time, the distribution of rules and Kafka partition offsets.'],
    ],
    repo: 'Fraud_Detetion_with_Apache_Flink', image: 'flink',
    stack: 'Java · Kafka · Apache Flink · Docker',
    metric: '2,000 simulated transactions',
    problem: 'Which transaction sequences should trigger a fraud alert?',
    method: 'I built a Flink job that reads a labeled transaction simulator. It merges alerts from keyed state, ten-second event-time windows and Flink CEP before writing to CSV and streaming to Kafka.',
    result: 'Of 936 labeled fraud cases in 2,000 simulated transactions, the rules detected 458 and missed 478. Matching alerts to transactions by account and time gave 85.45% precision, 48.93% recall and 62.23% F1.',
    limit: 'The evaluator matches each alert to one unclaimed transaction less than 500 ms away. It skips unmatched alerts. Results on simulated data may differ from real traffic.',
  },
  {
    title: 'Deepfake Video Detection',
    kind: 'Computer vision',
    repo: 'Deepfake_Detection',
    image: 'deepfake',
    stack: 'PyTorch · OpenCV · MediaPipe · Flask · Docker',
    metric: '2,055 test videos · 0.9670 ROC-AUC',
    problem: 'What can a sequence of faces reveal that a single frame might miss?',
    method: 'The model combines visual details from each frame with changes over time. A Flask dashboard lets a reviewer inspect the prediction alongside the frames that contributed to it.',
    steps: [
      ['Keeping videos separate', 'The training workflow groups frames by source video. A split check looks for video IDs shared between training and validation, where nearly identical frames could inflate the scores.'],
      ['From video to face crops', 'OpenCV samples frames at uniform intervals. MediaPipe BlazeFace locates and aligns faces. Each input clip contains ten RGB crops at 256 × 256 pixels. The dataset audit flags empty folders and blurry or low-quality crops.'],
      ['Learning across frames', 'EfficientNet-B4 extracts 1,792 features per frame. A four-layer Transformer with eight attention heads processes the sequence in order and produces one score for the clip.'],
      ['Inspecting a prediction', 'Fast Scan scores one clip. Deep Scan averages three clips. The dashboard shows individual scores and Grad-CAM maps. Selecting a keyframe moves the video to that moment so a reviewer can examine it in context.'],
      ['Reviewing past scans', 'The archive supports search and filtering by scan mode or outcome. Reviewers can reopen a session, export its JSON report or delete the stored video and analysis.'],
    ],
    result: 'The project report covers 669 real and 1,386 manipulated videos. The epoch 38 checkpoint achieved 0.9670 ROC-AUC and 0.9811 average precision. At a 0.50 threshold, accuracy was 91.78%, precision 94.97%, recall 92.71% and F1 0.9383.',
    limit: 'Blur, occlusion and overlapping faces can disrupt face extraction. The test scores describe this dataset. New generation methods and re-encoded videos need separate testing. A focus map alone cannot establish whether a video is authentic.',
  },
  {
    title: 'ScoutMetric Pro',
    kind: 'Football analytics',
    repo: 'ScoutMetric_Football_Player_25-26_Clustering',
    image: 'scout',
    stack: 'Python · Selenium · scikit-learn · Flask · Chart.js',
    metric: '2,141 players · 6 position groups',
    problem: 'Which players have similar playing styles when they play different numbers of minutes?',
    method: 'ScoutMetric Pro uses per-90 statistics to compare players in similar roles. Scouts can explore clusters, then compare two players on the pitch and across individual attributes.',
    steps: [
      ['From teams to player profiles', 'Selenium collects team pages, player IDs and per-90 statistics from FotMob. Position-specific CSV files keep the raw inputs available for inspection. The documented dataset covers five European leagues.'],
      ['Choosing meaningful comparisons', 'Goalkeepers, defenders, fullbacks, midfielders, wingers and strikers use separate feature sets. The selected scouting question changes which attributes matter. RobustScaler reduces the influence of extreme values before clustering.'],
      ['Comparing clustering methods', 'K-Means groups nearby profiles, DBSCAN identifies dense regions and outliers, and Gaussian mixture models allow overlapping groups. The dashboard exposes silhouette and Davies–Bouldin scores. BIC guides the choice of covariance structure for mixture models.'],
      ['Reading the dashboard', 'The Flask API supplies feature previews, model scores and cluster assignments to Chart.js. A scatter plot shows the groups, while summary tables and radar charts help explain which attributes distinguish them.'],
      ['From a cluster to a shortlist', 'The comparison view places two players side by side. Pitch positions, radar profiles, individual statistics and similar-player suggestions help a scout investigate why two players appear close in the model.'],
    ],
    result: 'For 274 midfielders in the five-league style analysis, K-Means found three clusters with a silhouette score of 0.3814. A Gaussian mixture found two groups and scored 0.3767. On 45 Premier League defenders, automatic silhouette selection in scikit-learn 1.9.0 yielded five K-Means clusters for duel statistics (0.5102).',
    limit: 'There are no ground-truth playing-style labels. The scores measure how well the groups separate in the chosen feature space. They cannot tell a scout whether a player will succeed at a particular club.',
  },
]
