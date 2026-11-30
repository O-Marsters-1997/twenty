import type { Meta, StoryObj } from '@storybook/react-vite';
import { SettingsGeneral } from '~/pages/settings/general/SettingsGeneral';
import {
  PageDecorator,
  type PageDecoratorArgs,
} from '~/testing/decorators/PageDecorator';
import { graphqlMocks } from '~/testing/graphqlMocks';

const meta: Meta<PageDecoratorArgs> = {
  title: 'Pages/Settings/SettingsGeneral',
  component: SettingsGeneral,
  decorators: [PageDecorator],
  args: { routePath: '/settings/general' },
  parameters: {
    msw: graphqlMocks,
  },
};

export default meta;

export type Story = StoryObj<typeof SettingsGeneral>;

export const Default: Story = {};
