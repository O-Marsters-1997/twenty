import { lingui } from '@lingui/vite-plugin';
import { isNonEmptyString } from '@sniptt/guards';
import stylex from '@stylexjs/unplugin';
import react from '@vitejs/plugin-react-swc';
import fs from 'fs';
import { Features } from 'lightningcss';
import path from 'path';
import { visualizer } from 'rollup-plugin-visualizer';
import {
  defineConfig,
  loadEnv,
  type PluginOption,
  searchForWorkspaceRoot,
} from 'vite';
import svgr from 'vite-plugin-svgr';

import {
  API_PROXY_PATHS,
  buildApiProxyMatcher,
} from './src/config/apiProxyPrefixes';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, __dirname, '');

  const {
    VITE_BUILD_SOURCEMAP,
    VITE_HOST,
    SSL_CERT_PATH,
    SSL_KEY_PATH,
    REACT_APP_PORT,
    REACT_APP_SERVER_BASE_URL,
    IS_DEBUG_MODE,
  } = env;

  const port = isNonEmptyString(REACT_APP_PORT)
    ? parseInt(REACT_APP_PORT)
    : 3001;

  const apiProxyTarget = isNonEmptyString(REACT_APP_SERVER_BASE_URL)
    ? REACT_APP_SERVER_BASE_URL
    : 'http://localhost:3000';

  const apiProxy = Object.fromEntries(
    API_PROXY_PATHS.map((apiPath) => [
      buildApiProxyMatcher(apiPath),
      { target: apiProxyTarget },
    ]),
  );

  const CHUNK_SIZE_WARNING_LIMIT = 1024 * 1024; // 1MB
  // Please don't increase this limit for main index chunk
  // If it gets too big then find modules in the code base
  // that can be loaded lazily, there are more!
  const MAIN_CHUNK_SIZE_LIMIT = 6.8 * 1024 * 1024; // 6.8MB for main index chunk
  const OTHER_CHUNK_SIZE_LIMIT = 5 * 1024 * 1024; // 5MB for other chunks

  if (VITE_BUILD_SOURCEMAP === 'true') {
    console.log(`VITE_BUILD_SOURCEMAP: ${VITE_BUILD_SOURCEMAP}`);
  }

  return {
    root: __dirname,
    cacheDir: '../../node_modules/.vite/packages/twenty-front',

    server: {
      port: port,
      proxy: apiProxy,
      ...(VITE_HOST ? { host: VITE_HOST } : {}),
      ...(SSL_KEY_PATH && SSL_CERT_PATH
        ? {
            protocol: 'https',
            https: {
              key: fs.readFileSync(env.SSL_KEY_PATH),
              cert: fs.readFileSync(env.SSL_CERT_PATH),
            },
          }
        : {
            protocol: 'http',
          }),
      fs: {
        allow: [
          searchForWorkspaceRoot(process.cwd()),
          '**/@blocknote/core/src/fonts/**',
        ],
      },
    },

    plugins: [
      stylex.vite({
        useCSSLayers: true,
        dev: mode === 'development',
        runtimeInjection: false,
        aliases: {
          '@/*': [path.resolve(__dirname, 'src/modules') + '/*'],
          '~/*': [path.resolve(__dirname, 'src') + '/*'],
        },
      }),
      react({
        plugins: [['@lingui/swc-plugin', {}]],
      }),
      svgr(),
      lingui({
        configPath: path.resolve(__dirname, './lingui.config.ts'),
      }),
      ...(env.ANALYZE === 'true'
        ? [
            visualizer({
              open: !process.env.CI,
              gzipSize: true,
              brotliSize: true,
              filename: 'dist/stats.html',
            }) as PluginOption,
          ]
        : []),
    ],

    optimizeDeps: {
      exclude: [
        '../../node_modules/.vite',
        '../../node_modules/.cache',
        '../../node_modules/twenty-ui',
      ],
      // Pre-bundle React and the heavy libraries reached through lazy() chains
      // (charts, rich-text editors). Otherwise a lazy story (e.g. a graph widget)
      // makes Vite discover the dep mid-render, triggering a re-optimize + page
      // reload that 404s every in-flight story import in browser-mode Storybook
      // tests (vite 8 / rolldown).
      include: [
        'react',
        'react-dom',
        'react-dom/client',
        'react/jsx-runtime',
        'react/jsx-dev-runtime',
        '@nivo/core',
        '@nivo/pie',
        '@nivo/line',
        '@nivo/arcs',
        '@react-spring/web',
        'd3-shape',
      ],
    },

    build: {
      minify: 'esbuild',
      outDir: 'build',
      sourcemap: VITE_BUILD_SOURCEMAP === 'true' ? 'hidden' : false,
      chunkSizeWarningLimit: CHUNK_SIZE_WARNING_LIMIT,
      rollupOptions: {
        treeshake: {
          manualPureFunctions: [
            'stylex.when.ancestor',
            'stylex.when.descendant',
            'stylex.when.siblingBefore',
            'stylex.when.siblingAfter',
            'stylex.when.anySibling',
          ],
        },
        //  Don't use manual chunks as it causes many issue
        // including this one we wasted a lot of time on:
        // https://github.com/rollup/rollup/issues/2793
        output: {
          plugins: [
            {
              name: 'chunk-size-limit',
              generateBundle(_options, bundle) {
                const oversizedChunks: string[] = [];

                Object.entries(bundle).forEach(([fileName, chunk]) => {
                  if (chunk.type === 'chunk' && chunk.code !== undefined) {
                    const size = Buffer.byteLength(chunk.code, 'utf8');
                    const isMainChunk =
                      fileName.includes('index') && chunk.isEntry;
                    const sizeLimit = isMainChunk
                      ? MAIN_CHUNK_SIZE_LIMIT
                      : OTHER_CHUNK_SIZE_LIMIT;
                    const limitType = isMainChunk ? 'main' : 'other';

                    if (size > sizeLimit) {
                      oversizedChunks.push(
                        `${fileName} (${limitType}): ${(size / 1024 / 1024).toFixed(2)}MB (limit: ${(sizeLimit / 1024 / 1024).toFixed(2)}MB)`,
                      );
                    }
                  }
                });

                if (oversizedChunks.length > 0) {
                  const errorMessage = `Build failed: The following chunks exceed their size limits:\n${oversizedChunks.map((chunk) => `  - ${chunk}`).join('\n')}`;
                  this.error(errorMessage);
                }
              },
            },
            // TODO; later - think about prefetching modules such
            // as date time picker, phone input etc...
          ],
        },
      },
    },

    envPrefix: 'REACT_APP_',

    define: {
      'process.env': {
        IS_DEBUG_MODE,
        IS_DEV_ENV: mode === 'development' ? 'true' : 'false',
      },
    },
    css: {
      modules: {
        localsConvention: 'camelCaseOnly',
      },
      lightningcss: {
        exclude: Features.DirSelector,
      },
    },
    resolve: {
      tsconfigPaths: true,
      alias: [
        {
          find: 'path',
          replacement: 'rollup-plugin-node-polyfills/polyfills/path',
        },
      ],
    },
  };
});
