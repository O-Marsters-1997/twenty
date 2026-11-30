import type { useRender } from '@base-ui/react/use-render';
import type { TooltipSide } from '@ui/primitives/surfaces/Tooltip/types/TooltipSide';
import type { TextTruncationProps } from '@ui/primitives/typography/Text/internal/TextTruncationProps';
import type { ReactNode } from 'react';

export type OverflowingTextWithTooltipProps = Omit<
  useRender.ComponentProps<'div'>,
  'children'
> &
  TextTruncationProps & {
    isTooltipMultiline?: boolean;
    tooltipDelay?: number;
    tooltipPlace?: TooltipSide;
    alwaysShowTooltip?: boolean;
    isFocusable?: boolean;
  } & (
    | {
        text: string | null | undefined;
        tooltipContent?: string;
      }
    | {
        text: Exclude<ReactNode, string | null | undefined>;
        tooltipContent: string;
      }
  );
