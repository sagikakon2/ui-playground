import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  dts: {
    tsconfig: './tsconfig.lib.json',
    compilerOptions: {
      jsx: 'react-jsx',
      moduleResolution: 'bundler',
    },
  },
  clean: true,
  external: ['react', 'react-dom', 'tailwindcss'],
  sourcemap: true,
  treeshake: true,
  splitting: false,
  tsconfig: './tsconfig.lib.json',
})
