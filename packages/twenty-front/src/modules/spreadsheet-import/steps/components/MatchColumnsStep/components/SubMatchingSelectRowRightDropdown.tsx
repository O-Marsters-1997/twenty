import { useLingui } from '@lingui/react/macro';
import * as stylex from '@stylexjs/stylex';
import { Dropdown } from 'twenty-ui/components/navigation';
import type { SelectOption } from 'twenty-ui/primitives/input';
import { useSpreadsheetImportInternal } from '@/spreadsheet-import/hooks/useSpreadsheetImportInternal';
import { SubMatchingSelectDropdownButton } from '@/spreadsheet-import/steps/components/MatchColumnsStep/components/SubMatchingSelectDropdownButton';
import { SubMatchingSelectInput } from '@/spreadsheet-import/steps/components/MatchColumnsStep/components/SubMatchingSelectInput';
import type {
  SpreadsheetMatchedSelectColumn,
  SpreadsheetMatchedSelectOptionsColumn,
} from '@/spreadsheet-import/types/SpreadsheetColumn';
import type { SpreadsheetMatchedOptions } from '@/spreadsheet-import/types/SpreadsheetMatchedOptions';
import { getFieldOptions } from '@/spreadsheet-import/utils/getFieldOptions';
import { DropdownContent } from '@/ui/layout/dropdown/components/DropdownContent';
import { DropdownRoot } from '@/ui/layout/dropdown/components/DropdownRoot';

type SubMatchingSelectRowRightDropdownProps = {
  option: SpreadsheetMatchedOptions | Partial<SpreadsheetMatchedOptions>;
  column:
    | SpreadsheetMatchedSelectColumn
    | SpreadsheetMatchedSelectOptionsColumn;
  onSubChange: (val: string, index: number, option: string) => void;
  placeholder: string;
  selectedOption?:
    | SpreadsheetMatchedOptions
    | Partial<SpreadsheetMatchedOptions>;
};

export const SubMatchingSelectRowRightDropdown = ({
  option,
  column,
  onSubChange,
  placeholder,
}: SubMatchingSelectRowRightDropdownProps) => {
  const entry = option.entry ?? '';
  const dropdownId = `sub-matching-select-dropdown-${column.index}-${entry}`;

  const { t } = useLingui();

  const { spreadsheetImportFields: fields } = useSpreadsheetImportInternal();
  const options = getFieldOptions(fields, column.value);
  const value = options.find(
    (fieldOption) => fieldOption.value === option.value,
  );

  const handleSelect = (selectedOption: SelectOption) => {
    onSubChange(selectedOption.value, column.index, entry);
  };

  return (
    <div {...stylex.props(styles.dropdownContainer)}>
      <DropdownRoot dropdownId={dropdownId} type="picker">
        <Dropdown.Trigger render={<div />} nativeButton={false}>
          <SubMatchingSelectDropdownButton
            column={column}
            option={option}
            placeholder={placeholder}
          />
        </Dropdown.Trigger>
        <DropdownContent align="start" aria-label={t`Match ${entry}`}>
          <SubMatchingSelectInput
            selectedOption={value}
            options={options}
            onOptionSelected={handleSelect}
          />
        </DropdownContent>
      </DropdownRoot>
    </div>
  );
};

const styles = stylex.create({
  dropdownContainer: {
    width: '100%',
  },
});
