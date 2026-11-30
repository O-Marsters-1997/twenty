import { createAtomState } from '@/ui/utilities/state/jotai/utils/createAtomState';
import type { Agent } from '~/generated-metadata/graphql';

export const workflowAiAgentActionAgentState = createAtomState<
  Agent | undefined
>({
  key: 'workflowAiAgentActionAgentState',
  defaultValue: undefined,
});
