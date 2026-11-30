import { isBoolean } from '@sniptt/guards';
import { isDefined } from '@ui/utilities/utils/isDefined';
import type { ReactNode } from 'react';

export const isRenderableSlot = (slot: ReactNode) =>
  isDefined(slot) && !isBoolean(slot) && slot !== '';
