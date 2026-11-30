import type z from 'zod';
import type {
  workflowConversationSchema,
  workflowConversationScopeSchema,
} from '@/workflow/schemas/workflow-conversation-schema';

export type WorkflowConversation = z.infer<typeof workflowConversationSchema>;

export type WorkflowConversationScope = z.infer<
  typeof workflowConversationScopeSchema
>;
