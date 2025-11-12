import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "@a1rth/css-normalize"
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
