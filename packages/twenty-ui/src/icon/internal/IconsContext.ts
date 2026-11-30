import type { IconComponent } from '@ui/icon/types/IconComponent';
import { createContext } from 'react';

export const IconsContext = createContext<Record<string, IconComponent>>({});
