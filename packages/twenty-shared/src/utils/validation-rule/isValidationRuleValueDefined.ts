import { isDefined } from '@/utils/validation/isDefined';
import { validationRuleNullPlaceholders } from '@/utils/validation-rule/validationRuleValueRegistry';

export const isValidationRuleValueDefined = (
  value: unknown,
): value is NonNullable<unknown> =>
  isDefined(value) &&
  !(typeof value === 'object' && validationRuleNullPlaceholders.has(value));
