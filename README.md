# Nguyen Tien Dat · Data Engineering Portfolio

A single-page English portfolio for data engineering internships. The four-stage pipeline introduces my data engineering workflow and the tools I use at each stage. Its interactions explain technical decisions using stored content. It has no connection to a live data source.

[Desktop screenshot](docs/home.png) · [Mobile screenshot](docs/mobile.png) · [GitHub profile](https://github.com/Tienndat2306)

![Portfolio homepage](docs/home.png)

## Local development

Tested on Windows with Node.js 24.14.0 and npm 11.9.0. Run from the directory containing package.json. Use npm.cmd in PowerShell if npm.ps1 is blocked.

```sh
npm ci
npm run dev
```

Open http://localhost:5173/ or the local address Vite prints. Installing dependencies requires registry access or a populated npm cache. No environment variables, GitHub tokens, database or backend are required.

| Command | Purpose |
| --- | --- |
| npm run dev | Start Vite with hot reload |
| npm run lint | Run Oxlint on the TypeScript and TSX sources |
| npm run build | Run strict TypeScript checks and produce the static dist directory |
| npm run preview | Serve the latest build locally at http://localhost:4173/ |

## Visual design

The interface borrows from antique printed books. Georgia and Times New Roman are system fonts. The paper grain, compass, engraved rules and book emblem are local SVGs in public. The chapter headings, leather cover, decorative borders and page treatments are styled in src/press.css. The 3D palette is defined in src/Pipeline.tsx. Refresh public/images/pipeline.webp from a transparent canvas capture if the 3D materials change. The original dashboard images and CV retain their source colors.

## Structure

- **src/main.tsx** mounts React 19 in Strict Mode.
- **src/App.tsx** contains the page, navigation, stage controls and the 3D error boundary. Each project has a fragment link. Use #reviews, #cinematch, #flink, #deepfake or #scout.
- **src/data.ts** contains project evidence, descriptions, repositories, stage text and contact links. Education appears in About.tsx and availability in App.tsx.
- **src/Book.tsx** powers all three readers. The first spread contains the cover. The second shows an automatic table of contents with a direct link to each chapter. Use the Contents button, pager, arrow keys or horizontal swipes. Page turns are always enabled. Reduced motion removes perspective and uses a shorter turn. First and Last (Home and End) jump to the covers. The red ribbon shows the active chapter. Browser history stores the current chapter and content block on this entry, so reloading preserves the reading position and a fresh project link opens at the beginning.
- **src/Projects.tsx** sets the three featured projects in display order through the highlights array. Each value matches the image ID of a project. Additional entries go into the chapter list without displacing the featured projects.
- **src/Resume.tsx** contains the English resume chapters. Update the text alongside the source PDF when the resume changes. The phone number remains in the PDF only.
- **src/volume.css** controls the shared cover layout and section headings.
- **src/About.tsx** contains a profile and a labeled grid of technology icons. **src/projects.css** styles the tools grid. **src/book.css** styles the reader.
- **src/Pipeline.tsx** uses Three.js and React Three Fiber 9 with an orthographic camera, procedural meshes, pointer selection and on-demand rendering. Vite loads this module separately. The camera stays fixed and the page retains scrolling.
- **src/index.css** defines responsive layout, focus styles and motion preferences. Below 960 CSS pixels or with reduced motion, visitors start with the local WebP preview. The stage buttons work independently of WebGL.
- **public/images** contains the static model preview and original dashboard screenshots. The case studies include English captions.
- **public/resume** contains the original PDF linked from the Resume reader. Replace Nguyen-Tien-Dat-Resume.pdf with a reviewed copy when updating the resume.
- **vite.config.ts** splits the Three.js core and renderer. The lockfile pins dependencies, including the compatible pluginutils override used during offline installation.

## Live products

The Products section follows Projects on the main page. Jump to it at `/#products`. The two chapters link to [PathFill AI](https://pathfill-ai.onrender.com/) and [Cube Lab](https://rubik-lab-phi.vercel.app/). Direct links use `/#pathfill-ai` and `/#cube-lab`. The reader shares pagination, keyboard shortcuts, page turns and the image gallery with the project book.

Update the catalog in `src/Products.tsx`. Each entry has a stable ID, a public URL, repository name, summary, tools, instructions and a list of screenshots. The screenshots come from [PathFill AI assets](https://github.com/Tienndat2306/pathfill-ai/tree/main/assets) and [Cube Lab screenshots](https://github.com/Tienndat2306/rubik-lab/tree/main/docs/screenshots). Keep matching WebP previews and PNG originals in `public/images`. Check the live URLs before release. The automated tests verify link destinations without contacting the deployed apps.

## Adding a project

1. Add an entry to `projects` in `src/data.ts` with a unique lowercase `image` ID, repository name, title, category, tools separated by ` · `, verified metric, question, approach, ordered steps, result and limitation. The array order sets the reading order.
2. Copy original PNG files and matching WebP previews with the same base names to `public/images`. In `src/screens.ts`, add an ordered array under the project ID. Each entry needs an image filename without the extension, a title, descriptive alt text and an English caption explaining what the reader can learn from the screen. Label prototypes and distinguish test results from live data.
3. Define boxes, arrows and caption in `src/Architecture.tsx`. Check the flow against the source and record metric evidence in `docs/project-audit.md`.
4. Open the project at `/#<id>`. Check the metric, tools and repository link on the opening page. Turn the pages to review the numbered figures and open each original at full resolution. The reader reserves space for unopened images without fetching them and limits each page to one figure.
5. Each contents page holds three entries. A desktop spread holds six and leaves the right page blank if it has no entries. To change the three cover picks, update `highlights` in `src/Projects.tsx`. Update the image and chapter expectations in `tests/browser.py` when changing the catalog.

## Project evidence

| Repository | Scope | Screenshot path within repository |
| --- | --- | --- |
| [E-commerce Sentiment Intelligence](https://github.com/Tienndat2306/Sentiment_Analysis_of_Online_Product_Reviews) | Personal project. The 5,472 potential conflicts require human review. LinearSVC results describe a separate holdout evaluation. | assets/ (6 dashboard tabs) |
| [CineMatch](https://github.com/Tienndat2306/CineMatch) | Personal project. The case study uses model and test counts because the catalog size varies across sources. | docs/screenshots/ (4 screens) |
| [Real-Time Fraud Detection](https://github.com/Tienndat2306/Fraud_Detetion_with_Apache_Flink) | Personal project. Precision and recall were measured on 2,000 simulated transactions. | results/ (Flink job graph and alert dashboard) |
| [Deepfake Video Detection](https://github.com/Tienndat2306/Deepfake_Detection) | Reported metrics cover 2,055 held-out videos. The dashboard and archive illustrate the research demo. | docs/images/ (dashboard, archive, training curves, ROC and confusion matrix) |
| [ScoutMetric Pro](https://github.com/Tienndat2306/ScoutMetric_Football_Player_25-26_Clustering) | The dataset contains 2,141 player records. Scores describe cluster separation on the specified filtered subsets. | dashboard/ (2 working screens) and app/templates/screen.png (design prototype) |

## Browser checks

Run the production build and keep npm run preview running on port 4173. The optional browser test uses Python Playwright with Chromium. Run these commands from a second terminal in the repository root.

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/browser.py
python tests/volumes.py
python tests/reader.py
python tests/products.py
# Run this additional test with the development server on port 5173
python tests/catalog.py
```

The test refreshes the homepage, mobile and case study screenshots in docs. It checks 1440, 1024, 768, 390 and 320 px layouts, reduced motion, a simulated missing WebGL API, stage selection, mobile navigation, keyboard controls, the inline book, page turns and closing page, resume preview, PDF integrity, fragment reloads, horizontal overflow, page exceptions and failed HTTP responses.

For manual review, Tab through the skip link, navigation and stage buttons. Use Space or Enter, then toggle 3D and confirm the stage remains selected. Open each full-resolution screenshot and review the PDF links. Run mobile Lighthouse on the preview and record actual scores. Targets are 90 for performance and 95 for accessibility. See docs/lighthouse-mobile.txt for local Chrome results. Repeat on the public origin after an approved release.

To inspect an illustration, activate it with Enter or a click. Use the arrow keys for the next or previous image, + and - to zoom, and Escape to return to the book. Scroll a magnified image to inspect details. The gallery loads the original PNG when opened. Diagrams scale as vectors.

## Release checklist

1. Confirm current internship availability, academic details, contact links and the public PDF. Review images for sensitive data. Everything in public is included in the build.
2. Run lint, build and browser checks. Inspect dist/index.html, dist/images and dist/resume.
3. For an approved static release, use the project root, Node 24, npm ci, npm run build and output directory dist. Serve over HTTP. Fragment navigation needs no custom rewrite rules.
4. Set VITE_SITE_URL to the approved HTTPS origin before building. The Vite HTML transform adds the canonical and Open Graph URLs and makes both social image URLs absolute. Without a domain the build retains a root-relative preview image. Verify direct fragment links and the PDF in a private browser window.

The project has no automated publishing step.
