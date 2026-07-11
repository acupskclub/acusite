import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

// GitHub Pages alt-repo (https://<user>.github.io/acusite/) barindirmasi
// icin HashRouter kullanilir: 404 yeniden yonlendirme trick'e gerek yok,
// rota segmentleri URL hash'inde tasinir (#/dergi, #/admin, ...).
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>
)
