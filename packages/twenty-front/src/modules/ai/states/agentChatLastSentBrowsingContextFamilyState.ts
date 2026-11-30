import type { BrowsingContext } from '@/ai/types/BrowsingContext';
import { createAtomFamilyState } from '@/ui/utilities/state/jotai/utils/createAtomFamilyState';

export const agentChatLastSentBrowsingContextFamilyState =
  createAtomFamilyState<BrowsingContext | null | undefined, string>({
    key: 'ai/agentChatLastSentBrowsingContextFamilyState',
    defaultValue: undefined,
  });
