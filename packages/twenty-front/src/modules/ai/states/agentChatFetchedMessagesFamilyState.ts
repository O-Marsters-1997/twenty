import type { ExtendedUIMessage } from 'twenty-shared/ai';
import { createAtomFamilyState } from '@/ui/utilities/state/jotai/utils/createAtomFamilyState';

export const agentChatFetchedMessagesFamilyState = createAtomFamilyState<
  ExtendedUIMessage[],
  { threadId: string | null }
>({
  key: 'agentChatFetchedMessagesFamilyState',
  defaultValue: [],
});
