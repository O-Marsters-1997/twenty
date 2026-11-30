import * as stylex from '@stylexjs/stylex';
import type { ReactNode } from 'react';
import { fontColor } from 'twenty-ui/theme/tokens.stylex';

const styles = stylex.create({
  subTitle: {
    color: fontColor['--t-font-color-secondary'],
    textAlign: 'center',
  },
});

export const SubTitle = ({ children }: { children?: ReactNode }) => (
  <div {...stylex.props(styles.subTitle)}>{children}</div>
);
