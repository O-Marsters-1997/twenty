import { getFirstNonEmptyLineOfRichText } from '@/blocknote-editor/utils/getFirstNonEmptyLineOfRichText';
import { parseInitialBlocknote } from '@/blocknote-editor/utils/parseInitialBlocknote';

export const getActivitySummary = (activityBody: string | null): string => {
  const blocks = parseInitialBlocknote(activityBody) ?? null;

  return getFirstNonEmptyLineOfRichText(blocks);
};
