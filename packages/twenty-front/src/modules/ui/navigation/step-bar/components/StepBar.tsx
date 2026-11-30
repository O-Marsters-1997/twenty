import * as stylex from '@stylexjs/stylex';
import React from 'react';
import { media } from 'twenty-ui/theme/constants.stylex';
import { useIsMobile } from 'twenty-ui/utilities';
import { Step, type StepProps } from './Step';

const styles = stylex.create({
  container: {
    flex: '1',
    alignItems: { default: null, [media.mobile]: 'center' },
    display: 'flex',
    justifyContent: { default: 'space-between', [media.mobile]: 'center' },
  },
});

export type StepBarProps = React.PropsWithChildren &
  React.ComponentProps<'div'> & {
    activeStep: number;
  };

export const StepBar = ({ activeStep, children }: StepBarProps) => {
  const isMobile = useIsMobile();

  return (
    <div {...stylex.props(styles.container)}>
      {React.Children.map(children, (child, index) => {
        if (!React.isValidElement(child)) {
          return null;
        }

        // @ts-expect-error
        if (child.type?.displayName !== Step.displayName) {
          return child;
        }

        // We should only render the active step, and if activeStep is -1, we should only render the first step only when it's mobile device
        if (
          isMobile &&
          (activeStep === -1 ? index !== 0 : index !== activeStep)
        ) {
          return null;
        }

        return React.cloneElement<StepProps>(child as any, {
          index,
          isLast: index === React.Children.count(children) - 1,
          activeStep,
        });
      })}
    </div>
  );
};

StepBar.Step = Step;
