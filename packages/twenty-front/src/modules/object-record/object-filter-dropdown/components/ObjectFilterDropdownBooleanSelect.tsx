import { t } from '@lingui/core/macro';
import * as stylex from '@stylexjs/stylex';
import { IconCheck } from 'twenty-ui/icon';
import { useTheme } from 'twenty-ui/theme';
import {
  backgroundTransparent,
  borderRadius,
  fontColor,
  spacing,
} from 'twenty-ui/theme/tokens.stylex';
import { useApplyObjectFilterDropdownFilterValue } from '@/object-record/object-filter-dropdown/hooks/useApplyObjectFilterDropdownFilterValue';
import { useObjectFilterDropdownFilterValue } from '@/object-record/object-filter-dropdown/hooks/useObjectFilterDropdownFilterValue';
import { ObjectFilterDropdownComponentInstanceContext } from '@/object-record/object-filter-dropdown/states/contexts/ObjectFilterDropdownComponentInstanceContext';
import { BooleanDisplay } from '@/ui/field/display/components/BooleanDisplay';
import { DropdownMenuItemsContainer } from '@/ui/layout/dropdown/components/DropdownMenuItemsContainer';
import { LegacyDropdownContent } from '@/ui/layout/dropdown/components/LegacyDropdownContent';
import { GenericDropdownContentWidth } from '@/ui/layout/dropdown/constants/GenericDropdownContentWidth';
import { useCloseDropdown } from '@/ui/layout/dropdown/hooks/useCloseDropdown';
import { SelectableList } from '@/ui/layout/selectable-list/components/SelectableList';
import { useAvailableComponentInstanceIdOrThrow } from '@/ui/utilities/state/component-state/hooks/useAvailableComponentInstanceIdOrThrow';

const styles = stylex.create({
  booleanSelectContainer: {
    background: {
      default: null,
      ':hover': backgroundTransparent['--t-background-transparent-light'],
    },
    alignItems: 'center',
    color: fontColor['--t-font-color-primary'],
    cursor: 'pointer',
    display: 'flex',
    borderBottomLeftRadius: borderRadius['--t-border-radius-sm'],
    borderBottomRightRadius: borderRadius['--t-border-radius-sm'],
    borderTopLeftRadius: borderRadius['--t-border-radius-sm'],
    borderTopRightRadius: borderRadius['--t-border-radius-sm'],
    paddingBottom: spacing['--t-spacing-2'],
    paddingLeft: spacing['--t-spacing-1'],
    paddingRight: spacing['--t-spacing-2'],
    paddingTop: spacing['--t-spacing-2'],
  },
  iconCheckContainer: {
    flex: '1',
    display: 'flex',
    justifyContent: 'flex-end',
  },
});

export const ObjectFilterDropdownBooleanSelect = () => {
  const objectFilterDropdownComponentInstanceId =
    useAvailableComponentInstanceIdOrThrow(
      ObjectFilterDropdownComponentInstanceContext,
    );
  const theme = useTheme();
  const options = [true, false];

  const { objectFilterDropdownFilterValue } =
    useObjectFilterDropdownFilterValue();

  const { applyObjectFilterDropdownFilterValue } =
    useApplyObjectFilterDropdownFilterValue();

  const { closeDropdown } = useCloseDropdown();

  const handleOptionSelect = (newValue: boolean) => {
    applyObjectFilterDropdownFilterValue(
      newValue.toString(),
      newValue ? t`True` : t`False`,
    );

    closeDropdown();
  };

  return (
    <LegacyDropdownContent
      widthInPixels={GenericDropdownContentWidth.ExtraLarge}
    >
      <SelectableList
        selectableListInstanceId={`${objectFilterDropdownComponentInstanceId}-boolean-select`}
        selectableItemIdArray={options.map((option) => option.toString())}
        focusId="boolean-select"
      >
        <DropdownMenuItemsContainer hasMaxHeight>
          {options.map((option) => (
            <div
              key={String(option)}
              onClick={() => handleOptionSelect(option)}
              {...stylex.props(styles.booleanSelectContainer)}
            >
              <BooleanDisplay value={option} />
              {objectFilterDropdownFilterValue === option.toString() && (
                <div {...stylex.props(styles.iconCheckContainer)}>
                  <IconCheck color={theme.grayScale.gray11} size={16} />
                </div>
              )}
            </div>
          ))}
        </DropdownMenuItemsContainer>
      </SelectableList>
    </LegacyDropdownContent>
  );
};
