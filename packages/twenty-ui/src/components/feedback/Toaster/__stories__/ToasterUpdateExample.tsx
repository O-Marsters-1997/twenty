import { ToastProvider } from '@ui/components/feedback/Toast/ToastProvider';

import { Toaster } from '../Toaster';
import type { ToasterUpdateExampleProps } from './ToasterUpdateExampleProps';
import { ToastUpdateControls } from './ToastUpdateControls';

export const ToasterUpdateExample = (props: ToasterUpdateExampleProps) => (
  <ToastProvider>
    <ToastUpdateControls {...props} />
    <Toaster />
  </ToastProvider>
);
