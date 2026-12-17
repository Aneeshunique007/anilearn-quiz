import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function localTtsPlugin() {
  return {
    name: 'local-tts-api',
    configureServer(server) {
      server.middlewares.use('/api/tts', async (req, res) => {
        try {
          const url = new URL(req.url || '/', 'http://localhost');
          const query = Object.fromEntries(url.searchParams.entries());
          const { default: handler } = await import('./api/tts.js');
          const mockRes = {
            setHeader: (k, v) => res.setHeader(k, v),
            status: (code) => {
              res.statusCode = code;
              return {
                send: (buf) => res.end(buf),
                json: (obj) => {
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify(obj));
                },
              };
            },
          };
          await handler({ query }, mockRes);
        } catch (err) {
          res.statusCode = 500;
          res.end(JSON.stringify({ error: String(err) }));
        }
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    localTtsPlugin(),
  ],
});
