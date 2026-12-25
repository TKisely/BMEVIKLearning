import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { allapotBetolt } from './ui/allapotSync'

// előbb a fájlba mentett haladás/jelölések kerülnek a localStorage-ba, csak utána indul az app
void allapotBetolt().finally(() =>
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  ),
)
