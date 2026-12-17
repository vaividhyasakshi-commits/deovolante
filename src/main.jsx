import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './styles/index.css'

const root = document.getElementById('root')
const page = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)
if (root.firstElementChild && root.dataset.path === window.location.pathname.replace(/\/?$/, '/')) {
  hydrateRoot(root, page)
} else {
  createRoot(root).render(page)
}


import AOS from 'aos'
import 'aos/dist/aos.css'
import './styles/design.css'

AOS.init({
  duration:700,
  offset:32,
  once:true,
  easing:'ease-out-cubic'
})

new ResizeObserver(()=>{
  AOS.refreshHard()
}).observe(document.getElementById('root'))
