import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Click from './button.jsx'
import { Multiple1, Multiple2 } from './export.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
createRoot(document.getElementById('')).render(
  <StrictMode>
    <Click/>
    <Multiple1/>
    <Multiple2/>
  </StrictMode>
)