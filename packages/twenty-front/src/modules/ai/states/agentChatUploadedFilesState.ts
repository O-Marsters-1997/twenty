import type { AgentChatFileUIPart } from '@/ai/types/AgentChatFileUIPart';
import { createAtomState } from '@/ui/utilities/state/jotai/utils/createAtomState';

export const agentChatUploadedFilesState = createAtomState<
  AgentChatFileUIPart[]
>({
  key: 'ai/agentChatUploadedFilesState',
  defaultValue: [],
});
