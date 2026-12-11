import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { SessionProvider } from "./context/session.context"
import App from './App.jsx'
import "bootstrap/dist/css/bootstrap.min.css"
import "./style.css"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SessionProvider>
    <App />
    </SessionProvider>
  </StrictMode>,
)
