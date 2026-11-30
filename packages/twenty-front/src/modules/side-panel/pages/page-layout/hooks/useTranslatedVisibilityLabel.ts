import { useLingui } from '@lingui/react/macro';
import { getVisibilityLabel } from '@/side-panel/pages/page-layout/utils/getVisibilityLabel';

export const useTranslatedVisibilityLabel = (
  expression: string | null | undefined,
): string => {
  const { t } = useLingui();

  return getVisibilityLabel(expression, {
    anyDevice: t`Any device`,
    mobile: t`Mobile`,
    desktop: t`Desktop`,
  });
};
