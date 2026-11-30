import type { Temporal } from 'temporal-polyfill';
import { createAtomState } from '@/ui/utilities/state/jotai/utils/createAtomState';

export const agentChatUISessionStartTimeState =
  createAtomState<Temporal.Instant | null>({
    key: 'agentChatUISessionStartTimeState',
    defaultValue: null,
  });
