import { mergeAttributes, Node } from '@tiptap/core';
import { TIPTAP_NODE_TYPES } from 'twenty-shared/utils';
import { readBlockStyleAttribute } from '@/advanced-text-editor/extensions/blocks/readBlockStyleAttribute';
import { inlineStyleToCss } from '@/advanced-text-editor/utils/inlineStyleToCss';

export const DividerNode = Node.create({
  name: TIPTAP_NODE_TYPES.DIVIDER,
  group: 'block',
  atom: true,

  addAttributes() {
    return {
      style: {
        default: {
          borderTopWidth: '1px',
          borderTopStyle: 'solid',
          borderTopColor: '#e1e1e1',
          marginTop: '16px',
          marginRight: '0px',
          marginBottom: '16px',
          marginLeft: '0px',
        },
        parseHTML: readBlockStyleAttribute,
        renderHTML: (attributes) => ({
          style: inlineStyleToCss(attributes.style),
          'data-style': JSON.stringify(attributes.style ?? {}),
        }),
      },
    };
  },

  parseHTML() {
    return [{ tag: 'hr[data-block-divider]' }];
  },

  renderHTML({ HTMLAttributes }) {
    return [
      'hr',
      mergeAttributes(HTMLAttributes, {
        'data-block-divider': 'true',
        class: 'block-divider',
      }),
    ];
  },
});
