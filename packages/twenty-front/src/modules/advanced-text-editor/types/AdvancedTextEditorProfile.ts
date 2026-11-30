import type { AnyExtension } from '@tiptap/core';
import type { AdvancedTextEditorExtensionContext } from '@/advanced-text-editor/types/AdvancedTextEditorExtensionContext';
import type { AdvancedTextEditorLegacyDocumentParser } from '@/advanced-text-editor/types/AdvancedTextEditorLegacyDocumentParser';

export type AdvancedTextEditorChrome = 'field' | 'document';

export type AdvancedTextEditorProfile = {
  chrome: AdvancedTextEditorChrome;
  minHeight: number;
  enableFullScreen: boolean;
  buildExtensions: (
    context: AdvancedTextEditorExtensionContext,
  ) => AnyExtension[];
  documentExtension?: AnyExtension;
  parseLegacyDocument?: AdvancedTextEditorLegacyDocumentParser;
};
