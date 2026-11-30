import { isNonEmptyString } from '@sniptt/guards';
import * as stylex from '@stylexjs/stylex';
import { useId } from 'react';
import { Tooltip } from 'twenty-ui/primitives/surfaces';
import { media } from 'twenty-ui/theme/constants.stylex';
import { fontColor, spacing } from 'twenty-ui/theme/tokens.stylex';
import { useDateTimeFormat } from '@/localization/hooks/useDateTimeFormat';
import { dateLocaleState } from '@/localization/states/dateLocaleState';
import { formatDateTimeString } from '@/object-record/record-field/ui/utils/formatDateTimeString';
import { TooltipDelay } from '@/ui/layout/tooltip/constants/TooltipDelay';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';
import { beautifyPastDateRelativeToNow } from '~/utils/date-utils';

const styles = stylex.create({
  eventRowDate: {
    paddingBlock: '0',
    paddingInline: spacing['--t-spacing-1'],
    color: fontColor['--t-font-color-tertiary'],
    display: { default: null, [media.mobile]: 'none' },
    whiteSpace: 'nowrap',
  },
});

type EventRowDateProps = {
  happensAt?: string;
};

export const EventRowDate = ({ happensAt }: EventRowDateProps) => {
  const { dateFormat, timeFormat, timeZone } = useDateTimeFormat();
  const { localeCatalog } = useAtomStateValue(dateLocaleState);

  const instanceId = useId();
  const dateElementId = `event-row-date-${instanceId.replace(/[^a-zA-Z0-9-_]/g, '-')}`;

  if (!isNonEmptyString(happensAt)) {
    return null;
  }

  const relativeHappensAt = beautifyPastDateRelativeToNow(
    happensAt,
    localeCatalog,
  );
  const exactHappensAt = formatDateTimeString({
    value: happensAt,
    timeZone,
    dateFormat,
    timeFormat,
    localeCatalog,
  });

  return (
    <Tooltip
      content={exactHappensAt}
      delay={TooltipDelay.mediumDelay}
      side="left"
    >
      <div
        id={dateElementId}
        tabIndex={0}
        {...stylex.props(styles.eventRowDate)}
      >
        {relativeHappensAt}
      </div>
    </Tooltip>
  );
};
