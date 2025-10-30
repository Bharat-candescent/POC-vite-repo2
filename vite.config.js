import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig(({ mode }) => {
  const isProduction = mode === 'production';
  console.log(`[CREDIT CARD MFE CONFIG 3001] Building in ${mode} mode.`);

  return {
    optimizeDeps: {
      esbuildOptions: {
        loader: {
          '.js': 'jsx',
        },
      },
    },
    plugins: [
      react({
        include: /\.(jsx|js|tsx|ts)$/,
      }),
      federation({
        name: 'CreditCardMFE',
        filename: 'remoteEntry.js',
        exposes: {
          './CreditCardDashboard': './src/CreditCardDashboard.jsx',
        },
        shared: {
          react: {
            singleton: true,
          },
          'react-dom': {
            singleton: true,
          },
        },
      }),
    ],
    server: {
      port: 3001,
      strictPort: true,
      cors: true,
    },
    preview: {
      port: 3001,
      strictPort: true,
      cors: true,
    },
    build: {
      modulePreload: false,
      target: 'esnext',
      minify: false,
      cssCodeSplit: false,
    },
  };
});
