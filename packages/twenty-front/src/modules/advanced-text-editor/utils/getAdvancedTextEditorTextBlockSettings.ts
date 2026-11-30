import { msg } from '@lingui/core/macro';
import type { AdvancedTextEditorBlockSetting } from '@/advanced-text-editor/types/AdvancedTextEditorBlockCatalog';
import { getAdvancedTextEditorTypographySettings } from '@/advanced-text-editor/utils/getAdvancedTextEditorTypographySettings';

export function getAdvancedTextEditorTextBlockSettings() {
  return [
    ...getAdvancedTextEditorTypographySettings(),
    {
      label: msg`Padding`,
      kind: 'style',
      property: 'padding',
      input: 'box',
      placeholder: '0',
    },
  ] as const satisfies readonly AdvancedTextEditorBlockSetting[];
}
