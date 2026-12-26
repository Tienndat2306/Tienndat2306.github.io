import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({mode})=>{
  const site=loadEnv(mode,'.').VITE_SITE_URL
  return {
  plugins: [react(), {
    name: 'portfolio-meta',
    transformIndexHtml(html:string){
      if(!site)return html
      const root=new URL('/',site).href
      return html.replaceAll('content="/portfolio-card.png"', 'content="'+root+'portfolio-card.png"')
        .replace('</head>', '<link rel="canonical" href="'+root+'" /><meta property="og:url" content="'+root+'" /></head>')
    },
  }],

  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'three-core', test: /three[\\/]build[\\/]three.core/ },
            { name: 'three-renderer', test: /three[\\/]build[\\/]three.module/ },
          ],
        },
      },
    },
  },
  }
})