// Configuração de análise estática para identificar problemas em JavaScript, TypeScript e componentes React.

import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  // Exclui o resultado gerado pelo build; a análise deve se concentrar nos arquivos de desenvolvimento.
  globalIgnores(['dist']),
  {
    // Aplica a configuração aos arquivos TypeScript e TSX encontrados no projeto.
    files: ['**/*.{ts,tsx}'],
    // Combina as recomendações gerais, de TypeScript, de hooks do React e de Fast Refresh.
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    // Reconhece os nomes globais do navegador, como window e document, durante a análise dos arquivos.
    languageOptions: {
      globals: globals.browser,
    },
  },
])
