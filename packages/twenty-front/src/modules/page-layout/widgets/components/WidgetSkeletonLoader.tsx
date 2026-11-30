import * as stylex from '@stylexjs/stylex';
import { SKELETON_HEIGHT_SIZES } from 'twenty-ui/primitives/feedback';
import { SkeletonLine } from '@/ui/feedback/skeleton/components/SkeletonLine';

const styles = stylex.create({
  container: {
    alignItems: 'center',
    display: 'flex',
    justifyContent: 'center',
    height: '100%',
    width: '100%',
  },
});

export const WidgetSkeletonLoader = () => {
  return (
    <div {...stylex.props(styles.container)}>
      <SkeletonLine width={120} height={SKELETON_HEIGHT_SIZES.m} />
    </div>
  );
};
