import type { Decorator } from '@storybook/react-vite';
import { FileUploadProvider } from '@/file-upload/components/FileUploadProvider';

export const FileUploadDecorator: Decorator = (Story) => (
  <FileUploadProvider>
    <Story />
  </FileUploadProvider>
);
