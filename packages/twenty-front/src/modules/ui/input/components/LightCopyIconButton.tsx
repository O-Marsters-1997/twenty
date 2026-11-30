import { useLingui } from '@lingui/react/macro';
import * as stylex from '@stylexjs/stylex';
import { LightIconButton } from 'twenty-ui/components/input';
import { IconCopy } from 'twenty-ui/icon';
import { spacing } from 'twenty-ui/theme/tokens.stylex';
import { useCopyToClipboard } from '~/hooks/useCopyToClipboard';

const styles = stylex.create({
  buttonContainer: {
    paddingBottom: '0',
    paddingLeft: spacing['--t-spacing-1'],
    paddingRight: spacing['--t-spacing-1'],
    paddingTop: '0',
  },
});

export type LightCopyIconButtonProps = {
  copyText: string;
};

export const LightCopyIconButton = ({ copyText }: LightCopyIconButtonProps) => {
  const { copyToClipboard } = useCopyToClipboard();
  const { t } = useLingui();

  return (
    <div {...stylex.props(styles.buttonContainer)}>
      <LightIconButton
        onClick={() => {
          copyToClipboard(copyText, t`Text copied to clipboard`);
        }}
        aria-label={t`Copy to Clipboard`}
      >
        <IconCopy />
      </LightIconButton>
    </div>
  );
};
