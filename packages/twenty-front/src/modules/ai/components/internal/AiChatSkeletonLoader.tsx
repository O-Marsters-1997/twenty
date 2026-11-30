import * as stylex from '@stylexjs/stylex';
import { spacing } from 'twenty-ui/theme/tokens.stylex';
import { aiChatContentContainerStyles } from '@/ai/components/StyledAiChatContentContainer';
import { SkeletonLine } from '@/ui/feedback/skeleton/components/SkeletonLine';

const styles = stylex.create({
  skeletonContainer: {
    padding: spacing['--t-spacing-3'],
    flex: '1',
    display: 'flex',
    flexDirection: 'column',
  },
});

export const AiChatSkeletonLoader = () => {
  return (
    <div
      {...stylex.props(
        aiChatContentContainerStyles.root,
        styles.skeletonContainer,
      )}
    >
      <SkeletonLine height={20} borderRadius={8} />
    </div>
  );
};
