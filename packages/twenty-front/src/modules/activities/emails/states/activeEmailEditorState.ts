import type { Editor } from '@tiptap/core';
import { createAtomState } from '@/ui/utilities/state/jotai/utils/createAtomState';

export const activeEmailEditorState = createAtomState<Editor | null>({
  key: 'activeEmailEditorState',
  defaultValue: null,
});
