import type { Decorator } from '@storybook/react-vite';
import { SidePanelProvider } from '@/ui/layout/side-panel/contexts/SidePanelContext';

export const SidePanelDecorator: Decorator = (Story) => (
  <SidePanelProvider value={{ isInSidePanel: false }}>
    <Story />
  </SidePanelProvider>
);
