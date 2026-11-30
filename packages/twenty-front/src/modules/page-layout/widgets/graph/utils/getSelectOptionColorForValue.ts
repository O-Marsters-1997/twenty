import { isDefined } from 'twenty-shared/utils';
import type { ThemeColor } from 'twenty-ui/theme';
import type { FieldMetadataItemOption } from '@/object-metadata/types/FieldMetadataItem';

export const getSelectOptionColorForValue = ({
  rawValue,
  selectOptions,
}: {
  rawValue: string | null | undefined;
  selectOptions: FieldMetadataItemOption[] | null | undefined;
}): ThemeColor | undefined => {
  if (!isDefined(selectOptions) || !isDefined(rawValue)) {
    return undefined;
  }

  const option = selectOptions.find((opt) => opt.value === rawValue);

  return option?.color;
};
