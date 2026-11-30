import { isNonEmptyString } from '@sniptt/guards';
import { TEXT_MARGIN_EXTRAS } from '@/page-layout/widgets/graph/constants/TextMarginExtras';

export const computeLeftAxisTitleWidth = ({
  yAxisLabel,
  legendFontSize,
}: {
  yAxisLabel?: string;
  legendFontSize: number;
}): number =>
  isNonEmptyString(yAxisLabel)
    ? legendFontSize + TEXT_MARGIN_EXTRAS.tickPaddingExtra
    : 0;
