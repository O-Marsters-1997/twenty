import * as stylex from '@stylexjs/stylex';
import { Outlet } from 'react-router-dom';
import { background } from 'twenty-ui/theme/tokens.stylex';
import { AppErrorBoundary } from '@/error-handler/components/AppErrorBoundary';
import { AppFullScreenErrorFallback } from '@/error-handler/components/AppFullScreenErrorFallback';

const styles = stylex.create({
  layout: {
    background: background['--t-background-secondary'],
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    scrollbarWidth: 'thin',
    height: 'calc(100dvh / var(--t-zoom, 1))',
    width: '100%',
  },
});

export const BlankLayout = () => {
  return (
    <div {...stylex.props(styles.layout)}>
      <AppErrorBoundary FallbackComponent={AppFullScreenErrorFallback}>
        <Outlet />
      </AppErrorBoundary>
    </div>
  );
};
