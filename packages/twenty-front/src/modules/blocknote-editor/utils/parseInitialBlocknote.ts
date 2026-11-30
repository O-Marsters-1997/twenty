import type { PartialBlock } from '@blocknote/core';
import { isArray, isNonEmptyString } from '@sniptt/guards';

export const parseInitialBlocknote = (
  blocknote?: string | null,
  logContext?: string,
): PartialBlock[] | undefined => {
  if (isNonEmptyString(blocknote) && blocknote !== '{}') {
    let parsedBody: PartialBlock[] | undefined;

    // TODO: Remove this once we have removed the old rich text
    try {
      parsedBody = JSON.parse(blocknote);
    } catch {
      console.warn(logContext ?? `Failed to parse blocknote body`);
      console.warn(blocknote);
    }

    if (!isArray(parsedBody) || parsedBody.length === 0) {
      return undefined;
    }

    return parsedBody;
  }

  return undefined;
};
