import camelCase from 'lodash.camelcase';
import { slugify } from 'transliteration';
import { addCustomSuffixIfIsReserved } from '@/metadata/utils/add-custom-suffix-if-reserved.util';

export const computeMetadataNameFromLabel = ({
  label,
  applyCustomSuffix = true,
}: {
  label: string;
  applyCustomSuffix?: boolean;
}): string => {
  if (!label) return '';

  const prefixedLabel = /^\d/.test(label) ? `n${label}` : label;

  if (prefixedLabel === '') return '';

  const formattedString = slugify(prefixedLabel, {
    trim: true,
    separator: '_',
    allowedChars: 'a-zA-Z0-9',
  });

  if (formattedString === '') {
    throw new Error(`Invalid label: "${label}"`);
  }

  const computedName = camelCase(formattedString);

  return applyCustomSuffix
    ? addCustomSuffixIfIsReserved(computedName)
    : computedName;
};
