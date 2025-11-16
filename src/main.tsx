import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>,)

/* TO-DO:
add in a service worker so that I can 
cache this offline and make it installable offline
*/