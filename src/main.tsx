// Ponto de entrada do frontend: importa o estilo global e monta a aplicação React no HTML.

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Obtém o elemento criado em index.html e entrega sua renderização ao React.
// StrictMode ativa verificações adicionais no desenvolvimento, inclusive repetição de efeitos para detectar problemas de limpeza.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
