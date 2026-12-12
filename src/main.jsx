import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './themes/theme-minimal.css'
import './themes/theme-vaporwave.css'
import './themes/theme-neobrutalismo-noche.css'
import App from './App.jsx'
import { THEME_STORAGE_KEY, aplicarTema } from './constants/themes'

try {
  const temaGuardado = JSON.parse(window.localStorage.getItem(THEME_STORAGE_KEY));
  aplicarTema(temaGuardado);
} catch {
  // sin tema guardado
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
