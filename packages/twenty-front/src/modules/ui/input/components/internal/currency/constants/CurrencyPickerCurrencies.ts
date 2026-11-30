import { CURRENCY_CODE_LABELS } from 'twenty-shared/constants';
import type { CurrencyPickerOption } from 'twenty-ui/components/input';

export const CURRENCY_PICKER_CURRENCIES: readonly CurrencyPickerOption[] =
  Object.entries(CURRENCY_CODE_LABELS).map(([code, { label }]) => ({
    code,
    name: label,
  }));
