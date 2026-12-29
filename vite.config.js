import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
/* A versão final é um único arquivo HTML, que abre com dois cliques e funciona sem internet. */
export default defineConfig({ plugins: [react(), viteSingleFile()], server: { port: 5199 } });
