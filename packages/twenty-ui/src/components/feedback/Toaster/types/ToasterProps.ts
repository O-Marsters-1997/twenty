import type { useRender } from '@base-ui/react/use-render';
import type { ToastNotification } from '@ui/components/feedback/Toast/types/ToastNotification';
import type { ToastProps } from '@ui/components/feedback/Toast/types/ToastProps';
import type { ComponentPropsWithRef } from 'react';

export type ToasterProps = Omit<ComponentPropsWithRef<'div'>, 'children'> & {
  container?: HTMLElement | null;
  getToastProps?: (
    toast: ToastNotification,
  ) => Partial<Omit<ToastProps, 'id' | 'onClose' | 'ref'>>;
  render?: useRender.RenderProp;
};
