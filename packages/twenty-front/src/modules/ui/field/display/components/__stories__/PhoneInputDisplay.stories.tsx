import type { Meta, StoryObj } from '@storybook/react-vite';
import { PhoneDisplay } from '@/ui/field/display/components/PhoneDisplay'; // Adjust the import path as needed
import { ComponentWithRouterDecorator } from '~/testing/decorators/ComponentWithRouterDecorator';

const meta: Meta = {
  title: 'UI/Input/PhoneInputDisplay/PhoneInputDisplay',
  component: PhoneDisplay,
  decorators: [ComponentWithRouterDecorator],
  args: {
    value: '+33788901234',
  },
};

export default meta;

type Story = StoryObj<typeof PhoneDisplay>;

export const Default: Story = {};
