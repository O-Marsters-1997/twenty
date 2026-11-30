import type { ProposedToolCall } from '@/ai/types/ProposedToolCall';
import type { ProposeToolCallToolStatus } from '@/ai/types/ProposeToolCallToolStatus';

export type ProposeToolCallToolResult = {
  status: ProposeToolCallToolStatus;
  proposal: ProposedToolCall;
  feedback?: string;
  error?: string;
  output?: unknown;
};
