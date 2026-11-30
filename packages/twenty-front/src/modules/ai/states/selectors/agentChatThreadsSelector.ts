import { isDefined } from 'twenty-shared/utils';
import { agentChatThreadListState } from '@/ai/states/agentChatThreadListState';
import { agentChatThreadRecordFamilySelector } from '@/ai/states/selectors/agentChatThreadRecordFamilySelector';
import type { AgentChatThreadRecord } from '@/ai/types/AgentChatThreadRecord';
import { createAtomSelector } from '@/ui/utilities/state/jotai/utils/createAtomSelector';

export const agentChatThreadsSelector = createAtomSelector<
  AgentChatThreadRecord[]
>({
  key: 'agentChatThreadsSelector',
  get: ({ get }) =>
    (get(agentChatThreadListState)?.threadIds ?? [])
      .map((threadId) => get(agentChatThreadRecordFamilySelector, threadId))
      .filter(isDefined),
});
