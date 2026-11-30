import type { ComponentPropsWithRef, ReactElement } from 'react';

export type OverflowingListProps = Omit<
  ComponentPropsWithRef<'div'>,
  'children'
> & {
  children: ReactElement[];
  showOverflowCount?: boolean;
  maxInlineCount?: number;
  overflowLabel?: string;
};
