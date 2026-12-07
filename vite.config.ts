// Configuração do Vite, usada pelo servidor de desenvolvimento e pelo build do frontend.

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Habilita a integração do React para processar JSX e atualizar componentes durante o desenvolvimento.
// A checagem de tipos continua sendo executada pelo tsc no comando de build definido em package.json.
export default defineConfig({
  plugins: [react()],
})
