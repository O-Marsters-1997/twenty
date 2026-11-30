import type { ComponentPropsWithRef, ReactNode } from 'react';

export type DropdownSectionProps = ComponentPropsWithRef<'div'> & {
  label?: ReactNode;
  scrollable?: boolean;
  columns?: number;
};
