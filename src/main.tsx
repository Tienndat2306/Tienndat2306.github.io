import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'
import './projects.css'
import './book.css'
import './press.css'
import './pagination.css'
import './volume.css'
import './binding.css'

if (location.hash) history.scrollRestoration = 'manual'

createRoot(document.getElementById('root')!).render(
  <StrictMode><App /></StrictMode>
)
