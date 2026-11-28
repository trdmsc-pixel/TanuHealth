import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

export default defineConfig(() => {
  const isSingle = process.env.VITE_SINGLE_FILE === 'true';
  return {
    plugins: isSingle ? [react(), viteSingleFile()] : [react()],
    build: {
      outDir: isSingle ? 'dist-single' : 'dist',
      sourcemap: false,
    },
  };
});
