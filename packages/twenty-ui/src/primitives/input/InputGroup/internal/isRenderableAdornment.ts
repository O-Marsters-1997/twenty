import { isBoolean } from '@sniptt/guards';
import { isDefined } from '@ui/utilities/utils/isDefined';
import type { ReactNode } from 'react';

export const isRenderableAdornment = (adornment: ReactNode) =>
  isDefined(adornment) && !isBoolean(adornment) && adornment !== '';
