import { t } from '@lingui/core/macro';
import * as stylex from '@stylexjs/stylex';
import { IconButton } from 'twenty-ui/components/input';
import { IconX } from 'twenty-ui/icon';

type SpreadSheetImportModalCloseButtonProps = {
  onClose: () => void;
};

export const SpreadSheetImportModalCloseButton = ({
  onClose,
}: SpreadSheetImportModalCloseButtonProps) => {
  return (
    <div {...stylex.props(styles.closeButtonContainer)}>
      <IconButton aria-label={t`Close import`} onClick={onClose}>
        <IconX />
      </IconButton>
    </div>
  );
};

const styles = stylex.create({
  closeButtonContainer: {
    alignItems: 'center',
    aspectRatio: '1',
    display: 'flex',
    justifyContent: 'center',
    position: 'absolute',
    height: '60px',
    right: '0',
    top: '0',
  },
});
