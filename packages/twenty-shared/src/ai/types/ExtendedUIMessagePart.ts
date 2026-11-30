import type { UIMessagePart, UITools } from 'ai';
import type { DataMessagePart } from '@/ai/types/DataMessagePart';

export type ExtendedUIMessagePart = UIMessagePart<DataMessagePart, UITools>;
