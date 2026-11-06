import { resolve } from 'path';
import { defineConfig, loadEnv } from 'vite';
import adminLogin from './api/admin-login.js';
import adminSession from './api/admin-session.js';
import adminLogout from './api/admin-logout.js';

const rootDir = import.meta.dirname || process.cwd();

const adminApiHandlers = {
  '/api/admin-login': adminLogin,
  '/api/admin-session': adminSession,
  '/api/admin-logout': adminLogout,
};

function localAdminApi(mode) {
  const env = loadEnv(mode, rootDir, '');
  for (const name of ['ADMIN_USERNAME', 'ADMIN_PASSWORD', 'ADMIN_SESSION_SECRET']) {
    if (env[name]) process.env[name] = env[name];
  }

  return {
    name: 'local-admin-api',
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const handler = adminApiHandlers[request.url?.split('?')[0]];
        if (!handler) return next();
        return Promise.resolve(handler(request, response)).catch(next);
      });
    }
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [localAdminApi(mode)],
  build: {
    rollupOptions: {
      input: {
        main: resolve(rootDir, 'index.html'),
        'ceiling-cloth-hangers': resolve(rootDir, 'products/ceiling-cloth-hangers.html'),
        'invisible-grills': resolve(rootDir, 'products/invisible-grills.html'),
        'pigeon-nets': resolve(rootDir, 'products/pigeon-nets.html'),
        'mosquito-nets': resolve(rootDir, 'products/mosquito-nets.html'),
        'shoe-racks': resolve(rootDir, 'products/shoe-racks.html'),
        'upvc-windows': resolve(rootDir, 'products/upvc-windows.html'),
        gallery: resolve(rootDir, 'gallery.html'),
        contact: resolve(rootDir, 'contact.html'),
        admin: resolve(rootDir, 'admin.html'),
      },
    },
  },
  server: {

    allowedHosts: 'all'
    
  },
}));
