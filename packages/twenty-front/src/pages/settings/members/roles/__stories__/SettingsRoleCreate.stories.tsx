import type { Meta, StoryObj } from '@storybook/react-vite';
import { SettingsRoleCreate } from '~/pages/settings/members/roles/SettingsRoleCreate';
import {
  PageDecorator,
  type PageDecoratorArgs,
} from '~/testing/decorators/PageDecorator';
import { graphqlMocks } from '~/testing/graphqlMocks';

const meta: Meta<PageDecoratorArgs> = {
  title: 'Pages/Settings/Roles/SettingsRoleCreate',
  component: SettingsRoleCreate,
  decorators: [PageDecorator],
  args: {
    routePath: '/settings/members/roles/create',
  },
  parameters: {
    msw: graphqlMocks,
  },
};

export default meta;

export type Story = StoryObj<typeof SettingsRoleCreate>;

export const Default: Story = {};
