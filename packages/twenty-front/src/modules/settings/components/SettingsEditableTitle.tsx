import * as stylex from '@stylexjs/stylex';
import { themeCssVariables } from 'twenty-ui/theme';
import {
  TitleInput,
  type TitleInputProps,
} from '@/ui/input/components/TitleInput';

const styles = stylex.create({
  titleInputContainer: {
    maxWidth: '420px',
    minWidth: '0',
    width: 'fit-content',
  },
});

export type SettingsEditableTitleProps = TitleInputProps;

export const SettingsEditableTitle = (props: SettingsEditableTitleProps) => (
  <div {...stylex.props(styles.titleInputContainer)}>
    <TitleInput
      {...props}
      sizeVariant={props.sizeVariant ?? 'sm'}
      textColor={props.textColor ?? themeCssVariables.font.color.primary}
    />
  </div>
);
