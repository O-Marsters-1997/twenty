import { useAddressFieldDisplay } from '@/object-record/record-field/ui/meta-types/hooks/useAddressFieldDisplay';
import { formatAddressDisplay } from '@/object-record/record-field/ui/utils/formatAddressDisplay';
import { TextDisplay } from '@/ui/field/display/components/TextDisplay/TextDisplay';

export const AddressFieldDisplay = () => {
  const { fieldValue, fieldDefinition } = useAddressFieldDisplay();
  const settings = fieldDefinition.metadata.settings;

  const subFields =
    settings && 'subFields' in settings ? settings.subFields : undefined;

  const parsedFieldValue = formatAddressDisplay(fieldValue, subFields);
  return <TextDisplay text={parsedFieldValue} />;
};
