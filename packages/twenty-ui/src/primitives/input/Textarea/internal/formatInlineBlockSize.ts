import { isNumber } from '@sniptt/guards';
import { isDefined } from '@ui/utilities/utils/isDefined';
import type { CSSProperties } from 'react';

export const formatInlineBlockSize = (
  blockSize: CSSProperties['blockSize'],
): string => {
  if (!isDefined(blockSize)) {
    return '';
  }

  return isNumber(blockSize) ? `${blockSize}px` : String(blockSize);
};
