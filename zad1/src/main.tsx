// StrictMode pomaga Reactowi wykrywać potencjalne problemy podczas tworzenia aplikacji.
import { StrictMode } from 'react'
// createRoot wskazuje miejsce, w którym React ma zbudować interfejs.
import { createRoot } from 'react-dom/client'
// Importuje główny komponent aplikacji z pliku App.tsx.
import App from './App.tsx'
// Importuje gotowe style Bootstrapa.
import 'bootstrap/dist/css/bootstrap.min.css'

// document.getElementById('root') pobiera element HTML o id "root" z index.html.
// createRoot tworzy w nim aplikację React.
createRoot(document.getElementById('root')!).render(
  // StrictMode jest tylko opakowaniem dodatkowych kontroli.
  // App jest głównym komponentem aplikacji.
  <StrictMode>
    <App />
  </StrictMode>,
)
