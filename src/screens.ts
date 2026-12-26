export type Plate = {
  plan?: string
  image: string
  title: string
  alt: string
  caption: string
}

export const screens: Record<string, Plate[]> = {
  reviews: [
    {
      image: 'overview_dashboard', title: 'Overview and trends',
      alt: 'Monthly review volume and negative sentiment on Tiki and Lazada',
      caption: 'Compare the share of negative reviews with monthly volume. A busy month can bring more complaints even when the complaint rate falls.',
    },
    {
      image: 'segments_and_categories', title: 'Price tiers and categories',
      alt: 'Heatmap of negative reviews across seven categories and three price bands',
      caption: 'Read across a category to see how complaints vary with price. Read down a price band to compare products at similar prices.',
    },
    {
      image: 'reviews', title: 'When stars and words disagree',
      alt: 'Flagged four- and five-star reviews with negative comments',
      caption: 'Read the original comment alongside its rating and buyer verification status. A mismatch is a reason for human review.',
    },
    {
      image: 'product_details', title: 'Product drill-down',
      alt: 'Product search results and a panel of individual reviews',
      caption: 'Filter the 69 flagged products, open an item to inspect its reviews, then export the records as CSV for follow-up.',
    },
    {
      image: 'temporal_drift', title: 'Changes over time',
      alt: 'Quarterly quality trends and a matrix of repeat buyer ratings',
      caption: 'Track quarterly changes across 395 products. The rating matrix shows how returning Tiki buyers scored the same item on a later visit.',
    },
    {
      image: 'ai_and_assistant', title: 'Live sentiment test',
      alt: 'Vietnamese review input with predicted sentiment and a rating conflict check',
      caption: 'Enter a review and a star rating to test LinearSVC. An optional Gemini check offers a second reading when the two signals disagree.',
    },
  ],
  cinematch: [
    {
      image: 'home', title: 'Browsing the catalog',
      alt: 'Featured title above rows of TV series and film posters',
      caption: 'Switch between movies and TV, browse popular series, or jump from current theatrical releases to classic films.',
    },
    {
      image: 'explore', title: 'Finding a title',
      alt: 'Search filters beside a grid of matching titles and ratings',
      caption: 'Search by title, actor or director. Narrow the results by genre and media type, then sort by IMDb rating.',
    },
    {
      image: 'detail', title: 'Inside a film',
      alt: 'Inception detail page with cast, watch links and audience scores',
      caption: 'Compare IMDb and TMDB ratings, check regional viewing options and save the film to your library. Related titles offer a next pick.',
    },
    {
      image: 'cinematch', title: 'For You',
      alt: 'Personalized film suggestions with Christopher Nolan selected as a favorite director',
      caption: 'Favorite directors, genres and library choices shape this feed. Disliking a pick removes it here while keeping it searchable elsewhere.',
    },
  ],
  flink: [
    {
      image: 'flink_dashboard', title: 'Following the stream',
      alt: 'Flink execution graph with parallel detection branches and output sinks',
      caption: 'Trace 2,000 simulated transactions through the rule branches. Follow the alert paths to Kafka for live monitoring and CSV for review.',
    },
    {
      image: 'flink', title: 'Watching alerts arrive',
      alt: 'Live fraud dashboard with alert rates, flagged accounts and Kafka offsets',
      caption: 'Compare alert volume by rule and inspect flagged accounts. FastAPI streams Kafka updates to the dashboard over Server-Sent Events.',
    },
  ],
  deepfake: [
    {
      image: 'deepfake', title: 'Video analysis',
      alt: 'Video prediction scores and Grad-CAM overlays on sampled frames',
      caption: 'Fast Scan reads one clip. Deep Scan averages three. Inspect the highlighted regions to see which parts of a frame influenced the score.',
    },
    {
      image: 'archive', title: 'Scan archive',
      alt: 'Saved video scans with filters, storage usage and report controls',
      caption: 'Filter past scans by mode or prediction, reopen a session to review the evidence, or export its report as JSON.',
    },
    {
      image: 'training_curves', title: 'Choosing a checkpoint',
      alt: 'Training loss, validation loss and validation AUC by epoch',
      caption: 'Validation AUC peaked at epoch 38. Training stopped at epoch 50, and the earlier checkpoint was retained for evaluation.',
    },
    {
      image: 'roc_curve', title: 'Choosing a threshold',
      alt: 'Test ROC curve with the equal error point marked in red',
      caption: 'The test ROC-AUC was 0.9670. At a threshold of 0.5270, the false positive and false negative rates were both about 8.5%.',
    },
    {
      image: 'confusion_matrix', title: 'Counting errors',
      alt: 'Confusion matrix for 2,055 real and manipulated test videos',
      caption: 'At the default threshold of 0.50, the model flagged 68 real videos as fake and missed 101 manipulated videos.',
    },
  ],
  scout: [
    {
      image: 'scout', title: 'Midfield playing styles',
      alt: 'Scatter plot of 274 midfielders colored by three playing styles',
      caption: 'Compare attacking output with ball recovery across five leagues. Hovering over a point in the app reveals the player and per-90 statistics.',
    },
    {
      image: 'comparison', title: 'Player comparison',
      alt: 'Pitch positions and radar chart for Alex Scott and Youri Tielemans',
      caption: 'Check where each midfielder plays before comparing passing, possession, defending, discipline and shooting on the radar chart.',
    },
    {
      image: 'scout_prototype', title: 'Comparison prototype',
      alt: 'Light ScoutMetric Pro mockup with a purple pitch and a profile radar',
      caption: 'This static design study places sample profiles beside a pitch and radar chart. The previous screen shows the working comparison tool.',
    },
  ],
}
