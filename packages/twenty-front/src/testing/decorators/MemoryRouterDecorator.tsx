import type { Decorator } from '@storybook/react-vite';
import { MemoryRouter } from 'react-router-dom';
import { MemoryRouterAppNavigatorProvider } from '~/testing/components/MemoryRouterAppNavigatorProvider';

export const MemoryRouterDecorator: Decorator = (Story) => (
  <MemoryRouter>
    <MemoryRouterAppNavigatorProvider>
      <Story />
    </MemoryRouterAppNavigatorProvider>
  </MemoryRouter>
);
