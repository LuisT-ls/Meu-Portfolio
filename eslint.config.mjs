import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTypeScript from 'eslint-config-next/typescript'

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'coverage/**',
    '.vercel/**',
    'node_modules/**',
    'next-env.d.ts',
    'public/pdf.worker.min.mjs',
  ]),
])

export default eslintConfig
