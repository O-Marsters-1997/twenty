import '@fontsource/dm-mono/400.css';
import '@fontsource/dm-mono/500.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';

import { i18n } from '@lingui/core';
import { I18nProvider } from '@lingui/react';
import type { Preview } from '@storybook/react-vite';
import { HttpResponse, http } from 'msw';
import { initialize, mswLoader } from 'msw-storybook-addon';
import { SOURCE_LOCALE } from 'twenty-shared/translations';
import { FileUploadProvider } from '../src/modules/file-upload/components/FileUploadProvider';
import { DateFormat } from '../src/modules/localization/constants/DateFormat';
import { TimeFormat } from '../src/modules/localization/constants/TimeFormat';
import { resetJotaiStore } from '../src/modules/ui/utilities/state/jotai/jotaiStore';
import { UserContext } from '../src/modules/users/contexts/UserContext';
import { RootDecorator } from '../src/testing/decorators/RootDecorator';
// Monaco's worker factory for CodeEditor / GraphiQL stories, normally set up in src/index.tsx.
import '../src/modules/app/utils/setupMonacoEnvironment';

import 'twenty-ui/style.css';
import { GRAY_SCALE_LIGHT, ThemeProvider } from 'twenty-ui/theme';
import { messages as enMessages } from '../src/locales/generated/en';

i18n.load({ [SOURCE_LOCALE]: enMessages });
i18n.activate(SOURCE_LOCALE);

import { ClickOutsideListenerContext } from '../src/modules/ui/utilities/pointer-event/contexts/ClickOutsideListenerContext';

const MOCK_IMAGE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="192" height="192"><rect width="192" height="192" fill="${GRAY_SCALE_LIGHT.gray6}"/></svg>`;

const respondWithMockImage = () =>
  new HttpResponse(MOCK_IMAGE_SVG, {
    headers: { 'Content-Type': 'image/svg+xml' },
  });

const remoteImageMockHandlers = [
  http.get('https://picsum.photos/*', respondWithMockImage),
  http.get('https://twenty-icons.com/*', respondWithMockImage),
  http.get('https://twentyhq.github.io/*', respondWithMockImage),
  http.get('https://via.placeholder.com/*', respondWithMockImage),
  http.get(
    'https://twenty-front-screenshots.s3.eu-west-3.amazonaws.com/*',
    respondWithMockImage,
  ),
];

initialize(
  {
    onUnhandledRequest: async (request: Request) => {
      const fileExtensionsToIgnore =
        /\.(ts|tsx|js|jsx|svg|css|png|woff2)(\?v=[a-zA-Z0-9]+)?/;

      if (fileExtensionsToIgnore.test(request.url)) {
        return;
      }

      if (request.url.startsWith('http://localhost:3000/files/')) {
        return;
      }

      try {
        const requestBody = await request.json();

        console.warn(`Unhandled ${request.method} request to ${request.url}
        with payload ${JSON.stringify(requestBody)}\n
        This request should be mocked with MSW`);
      } catch (error) {
        console.error(`Cannot parse msw request body : ${error}`);
      }

      console.warn(
        `Unhandled ${request.method} request to ${request.url} \n  This request should be mocked with MSW`,
      );
    },
    quiet: true,
  },
  remoteImageMockHandlers,
);

// Date-aware components need a real IANA timeZone, not UserContext's default `{}`; nest a UserContext.Provider to override.
const STORYBOOK_DEFAULT_USER_CONTEXT = {
  dateFormat: DateFormat.DAY_FIRST,
  timeFormat: TimeFormat.HOUR_24,
  timeZone: 'UTC',
};

const INTER_FONT_WEIGHTS = ['400', '500', '600'];

const waitForInterFontLoadedBeforeScreenshot = async () => {
  await Promise.all(
    INTER_FONT_WEIGHTS.map((weight) =>
      document.fonts.load(`${weight} 1em Inter`),
    ),
  );
  await document.fonts.ready;
};

const preview: Preview = {
  decorators: [
    (Story) => {
      return (
        <I18nProvider i18n={i18n}>
          <ThemeProvider colorScheme="light">
            <FileUploadProvider>
              <ClickOutsideListenerContext.Provider
                value={{ excludedClickOutsideId: undefined }}
              >
                <UserContext.Provider value={STORYBOOK_DEFAULT_USER_CONTEXT}>
                  <Story />
                </UserContext.Provider>
              </ClickOutsideListenerContext.Provider>
            </FileUploadProvider>
          </ThemeProvider>
        </I18nProvider>
      );
    },
    RootDecorator,
  ],

  beforeEach: () => {
    resetJotaiStore();
  },

  loaders: [mswLoader, waitForInterFontLoadedBeforeScreenshot],

  parameters: {
    argos: {
      // CSS zoom combined with viewport-sized stories makes the iframe grow during capture.
      fitToContent: { zoom: 1 },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    mockingDate: new Date('2024-03-12T09:30:00.000Z'),
    options: {
      storySort: {
        order: ['UI', 'Modules', 'Pages'],
      },
    },
  },
};

export default preview;
