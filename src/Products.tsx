import {ArrowUpRight, Github} from 'lucide-react'
import {Book} from './Book'
import {Illustration} from './Gallery'
import type {Chapter} from './Pagination'
import {profile} from './data'
import type {Plate} from './screens'

const products = [
  {
    id:'pathfill-ai', title:'PathFill AI', kind:'Logic puzzle',
    url:'https://pathfill-ai.onrender.com/', repo:'pathfill-ai',
    note:'Hosted on Render free tier — initial wake-up may take ~30s.',
    summary:'One continuous path · 10 AI solvers',
    stack:['Python','FastAPI','React','OR-Tools'],
    intro:'Start at 1 and visit the numbered checkpoints in order. Cover every open square exactly once, without crossing a wall or retracing your path.',
    detail:'Try a puzzle by hand, then race several solvers on the same board. The debugger reveals why a promising move can leave part of the grid unreachable.',
    experiment:'Run the same board with two solvers. Which one visits fewer states? Change a single wall in the editor and repeat the race to see whether the same strategy still wins.',
    views:[
      ['play_mode','Find a path','Numbered grid with walls and path controls','Drag across adjacent squares or use the keyboard. Ask for a hint when the route gets tight, or watch the solver finish the board.'],
      ['race_mode','Compare search strategies','Solver grids running side by side in the race arena','Choose a set of algorithms and adjust playback speed. Compare their progress on the same puzzle and see where their routes diverge.'],
      ['debugger_mode','Inspect a dead end','Pruning debugger with a partially explored grid','Follow the search one decision at a time. Look for the move that cuts off an empty region and forces the solver to backtrack.'],
      ['editor_mode','Design a puzzle','Level editor with a customizable board','Place checkpoints and walls to shape the route. Share the resulting board with a friend to compare solutions.'],
      ['daily_mode','Daily challenge','Dated puzzle and leaderboard','Solve the challenge for the day and compare your result with other entries on the leaderboard.'],
      ['vs_ai_mode','Race the computer','Human and AI boards in a head-to-head match','Play against a solver on the same layout. Watch both paths develop as you work toward the last checkpoint.'],
    ],
  },
  {
    id:'cube-lab', title:'Cube Lab', kind:'3D learning tool',
    url:'https://rubik-lab-phi.vercel.app/', repo:'rubik-lab',
    summary:'3×3 cube · Two solving methods',
    stack:['React','TypeScript','Three.js','Web Workers'],
    intro:'Enter the colors of a physical cube or start with a random scramble. Follow the solution on a 3D cube, then practice the sequence against the clock.',
    detail:'Choose the seven-stage beginner method or the Kociemba two-phase solver. Both run in a browser worker so you can interact with the cube during computation.',
    views:[
      ['input-dark','Enter a scramble','Unfolded cube with a color palette and sticker counters','Paint the six faces using the fixed centers as a guide. Validation checks color counts, piece orientation and whether the state is physically possible.'],
      ['solve-3d-dark','Solve layer by layer','Dark 3D solver with beginner stages and move controls','Start with the white cross. Step through each turn and use the stage list to see which pieces the current sequence should place.'],
      ['solve-3d-light','Review the moves','Light theme showing a 3D cube and move notation','Switch to the light theme and follow the notation alongside the cube. Replay a sequence to see which stickers move together.'],
      ['guide-dark','Practice a formula','Formula guide with an interactive 3D sandbox','Try a beginner formula in the sandbox. Watch how the sequence changes the target pieces while preserving completed sections.'],
      ['practice-dark','Time a solve','Practice timer with scramble and solve history','Use the spacebar to start and stop the timer. Track your personal best and averages over five or twelve solves, saved in this browser.'],
    ],
  },
]

export const productChapters:Chapter[]=products.map(product=>{
  const {id,title,kind,url,repo,stack,summary,intro,detail}=product
  const items:Plate[]=product.views.map(([image,title,alt,caption])=>({image,title,alt,caption}))
  return {id,title,kind,project:true,url,blocks:measuring=>[
    <div key="intro">
      <strong className="metric">{summary}</strong>
      <ul className="stack" aria-label="Tools">{stack.map(tool=><li key={tool}>{tool}</li>)}</ul>
      <div className="launch">
        <a href={url} target="_blank" rel="noreferrer">Open app <ArrowUpRight size={16}/></a>
        <a href={profile.github+'/'+repo} target="_blank" rel="noreferrer"><Github size={15}/>GitHub</a>
      </div>
      {product.note && <p className="hostNote">{product.note}</p>}
    </div>,
    <div key="introText" className="initial"><p>{intro}</p></div>,
    <section key="guide"><h3>What to try</h3><p>{detail}</p></section>,
    ...items.map((item,index)=><Illustration key={item.image} items={items} index={index} measuring={measuring}/>),
    ...(product.experiment ? [
      <section key="experiment">
        <h3>One wall, two strategies</h3>
        <p>{product.experiment}</p>
        <div className="launch"><a href={url} target="_blank" rel="noreferrer">Try PathFill AI <ArrowUpRight size={16}/></a></div>
      </section>,
    ] : []),
  ]}
})

export function Products(){
  return <section className="section" id="products">
    <div className="sectionTitle"><h2><small>Chapter III</small>Live products</h2></div>
    <Book chapters={productChapters} featured={productChapters.map(p=>p.id)} products/>
  </section>
}