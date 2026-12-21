import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.jsx'
import MathDoodles from './components/MathDoodles.jsx'
// "/react" is the version for plain React apps like this one (Vite), not Next.js
import { Analytics } from '@vercel/analytics/react'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <MathDoodles />
      <App />
      {/* Counts visitors and page views for the Vercel dashboard. Shows nothing on the page. */}
      <Analytics />
    </BrowserRouter>
  </StrictMode>,
)
