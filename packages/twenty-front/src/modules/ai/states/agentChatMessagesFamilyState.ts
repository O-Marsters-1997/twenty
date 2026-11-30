import type { ExtendedUIMessage } from 'twenty-shared/ai';
import { createAtomFamilyState } from '@/ui/utilities/state/jotai/utils/createAtomFamilyState';

export const agentChatMessagesFamilyState = createAtomFamilyState<
  ExtendedUIMessage[],
  { threadId: string | null }
>({
  key: 'agentChatMessagesFamilyState',
  defaultValue: [],
});
