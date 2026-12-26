# Portfolio evidence review · 26 December 2026

The five local main commits matched GitHub main at review time. The diagrams summarize the code at those commits. Counts from local files can change independently of Git. The portfolio does not query these repositories at runtime.

## Review sentiment

[Sentiment_Analysis_of_Online_Product_Reviews at f938eded](https://github.com/Tienndat2306/Sentiment_Analysis_of_Online_Product_Reviews/tree/f938eded4cd53eb13f0e5061c57a54298fb41a80)

- Airflow defines the Silver quality gate in `airflow/dags/dag_de.py` and parallel sklearn and MLlib training followed by evaluation and inference in `dag_ds.py`. The diagram shows the data dependency between the DAGs. It does not imply an automatic trigger.
- Counted 225,659 rows in `data/gold/gold_reviews.parquet`. Of 69,113 usable texts, 5,472 had both is_text_usable and is_conflict set. Seven trends Parquet outputs cover category, customer, price tier, product, time, customer journey and product drift.
- Counted 50,472 train and 12,618 test rows in `data/gold/train_test_split.parquet`. The active model in `models/metadata.json` is calibrated LinearSVC. Accuracy 0.9233 and macro-F1 0.7845 come from `models/evaluation_report.json`. No retraining was performed.

## CineMatch

[CineMatch at eceae1c1](https://github.com/Tienndat2306/CineMatch/tree/eceae1c14aab2e3db4ede4d69f3cb6d2de942bb3)

- Checked `dags/tmdb_daily.py`, `dags/weekly_refs.py` and `dags/catalog_ingest.py`. MovieLens is a separate on-demand import via `pipelines.load_movielens`. The PDF groups it with scheduled ingestion. The reader clarifies that distinction.
- Counted 12 models, 22 tests and one snapshot in the local dbt target manifest. Counts describe definitions, not a fresh test run.
- `docs/eval_results.json` reports 196 test users and Recall@10 of 0.0535 for popularity, 0.0627 for item CF and 0.0625 for hybrid. The historical CV records 2,370 embedded titles. The repository README reports 2,449. Neither count is a live database query.

## Flink

[Fraud_Detetion_with_Apache_Flink at a013dee1](https://github.com/Tienndat2306/Fraud_Detetion_with_Apache_Flink/tree/a013dee1e41fb1afd777d263f536b759767e0941)

- `src/main/java/com/frauddetection/FraudDetectionJob.java` reads LabeledTransactionSource. The job unions R1/R3 state, R2 tumbling windows and R4 CEP. It writes alerts to CSV and supports Kafka output.
- Recomputed run 1 from `results/ground-truth_run1.csv` and `results/alerts_run1.csv` following `scripts/evaluate.py`. Sort alerts by time and take the nearest unclaimed transaction for that account within strictly less than 500 ms. One of 537 alerts had no match. The 2,000 transactions yielded 458 true positives, 78 false positives, 478 false negatives and 986 true negatives. Precision was 85.45%, recall 48.93% and F1 62.23%.

## Deepfake detection

[Deepfake_Detection at 325546e3](https://github.com/Tienndat2306/Deepfake_Detection/tree/325546e35932f5b848d4e902d68c4d98c1846ab8)

- Checked `configs/model_config.yaml`, `models/deepfake_model.py` and app scan settings. Each clip has 10 RGB crops at 256 × 256. EfficientNet-B4 emits 1,792 features per frame. The Transformer has four layers and eight heads.
- The README reports epoch 38 validation AUC 0.9770 and test AUC 0.9670 on 669 real and 1,386 manipulated videos. Test AP was 0.9811. At threshold 0.50, accuracy was 91.78%, precision 94.97%, recall 92.71% and F1 0.9383. These are reported results. No independent video inference was run.

## ScoutMetric

[ScoutMetric_Football_Player_25-26_Clustering at a2c9facc](https://github.com/Tienndat2306/ScoutMetric_Football_Player_25-26_Clustering/tree/a2c9facc282c026d491c6da84ff578a6f642f6fe)

- Counted 2,141 distinct player IDs across six CSVs in local `data/player_stats`, the source read by `clustering/football_player_clustering.py`. The data covered five leagues.
- Re-ran Football_Player_Clustering with scikit-learn 1.9.0. Midfielder / Top 5 League / Style yielded 274 profiles. K-Means gave three clusters with silhouette 0.381446 and GMM gave two with 0.376706.
- Defender / Premier League / Duel gave 45 profiles. Default K-Means selected five clusters and scored 0.510166. Explicit Manual mode with k=2 scored 0.486599. Neither reproduced the README score 0.572600. The portfolio uses the default local result. The cause of the discrepancy remains unknown.

## CV maintenance

Review `src/Resume.tsx` alongside `public/resume/Nguyen-Tien-Dat-Resume.pdf`. The reader paraphrases the PDF and omits the phone number. Anyone with access to the published PDF can read that number. Run `python tests/resume_sync.py` with pypdf installed to check shared facts after editing. Update the expected values when intentionally revising both copies. The test does not verify professional credentials or synchronize files automatically.
