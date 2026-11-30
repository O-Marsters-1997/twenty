import type { InputProps } from '@ui/primitives/input/Input/types/InputProps';
import type { ReactElement, ReactNode } from 'react';

export type SearchInputProps = InputProps & {
  filterDropdown?: (filterButton: ReactElement) => ReactNode;
  filterButtonAriaLabel?: string;
};
