import { formatRecordReference } from 'twenty-shared/ai';
import type { ChatReferenceIdentity } from '@/ai/types/ChatReferenceIdentity';
import { getChatReferenceIdentitySegment } from '@/ai/utils/getChatReferenceIdentitySegment';

export const formatChatReference = (
  reference: ChatReferenceIdentity & { displayName: string },
): string => {
  if (reference.kind === 'record') {
    return formatRecordReference(reference);
  }

  return `[[${reference.kind}:${getChatReferenceIdentitySegment(reference)}:${reference.displayName}]]`;
};
