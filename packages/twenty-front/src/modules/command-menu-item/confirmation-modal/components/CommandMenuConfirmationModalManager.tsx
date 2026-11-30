import * as stylex from '@stylexjs/stylex';
import { COMMAND_MENU_CONFIRMATION_MODAL_RESULT_BROWSER_EVENT_NAME } from 'twenty-shared/constants';
import type {
  CommandMenuConfirmationModalResult,
  CommandMenuConfirmationModalResultBrowserEventDetail,
} from 'twenty-shared/types';
import { isDefined } from 'twenty-shared/utils';
import { spacing } from 'twenty-ui/theme/tokens.stylex';
import { COMMAND_MENU_CONFIRMATION_MODAL_INSTANCE_ID } from '@/command-menu-item/confirmation-modal/constants/CommandMenuItemConfirmationModalId';
import { commandMenuItemConfirmationModalConfigState } from '@/command-menu-item/confirmation-modal/states/commandMenuItemConfirmationModalState';
import { NavigationButton } from '@/ui/input/components/NavigationButton';
import { ConfirmationDialog } from '@/ui/layout/dialog/components/ConfirmationDialog';
import { isDialogOpenedComponentState } from '@/ui/layout/dialog/states/isDialogOpenedComponentState';
import { useAtomComponentStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomComponentStateValue';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';
import { useSetAtomState } from '@/ui/utilities/state/jotai/hooks/useSetAtomState';

const styles = stylex.create({
  centeredButton: {
    boxSizing: 'border-box',
    marginTop: spacing['--t-spacing-2'],
  },
});

export const CommandMenuConfirmationModalManager = () => {
  const commandMenuItemConfirmationModalConfig = useAtomStateValue(
    commandMenuItemConfirmationModalConfigState,
  );
  const isDialogOpened = useAtomComponentStateValue(
    isDialogOpenedComponentState,
    COMMAND_MENU_CONFIRMATION_MODAL_INSTANCE_ID,
  );
  const setCommandMenuItemConfirmationModalConfig = useSetAtomState(
    commandMenuItemConfirmationModalConfigState,
  );

  const caller = commandMenuItemConfirmationModalConfig?.caller;

  const emitConfirmationResult = (
    confirmationResult: CommandMenuConfirmationModalResult,
  ) => {
    if (!isDefined(caller)) {
      return;
    }

    window.dispatchEvent(
      new CustomEvent<CommandMenuConfirmationModalResultBrowserEventDetail>(
        COMMAND_MENU_CONFIRMATION_MODAL_RESULT_BROWSER_EVENT_NAME,
        {
          detail: {
            caller,
            confirmationResult,
          },
        },
      ),
    );

    setCommandMenuItemConfirmationModalConfig(null);
  };

  if (!commandMenuItemConfirmationModalConfig || !isDialogOpened) {
    return null;
  }

  const linkButton = commandMenuItemConfirmationModalConfig.linkButton;

  return (
    <ConfirmationDialog
      dialogId={COMMAND_MENU_CONFIRMATION_MODAL_INSTANCE_ID}
      title={commandMenuItemConfirmationModalConfig.title}
      subtitle={commandMenuItemConfirmationModalConfig.subtitle}
      onConfirmClick={() => emitConfirmationResult('confirm')}
      onClose={() => emitConfirmationResult('cancel')}
      confirmButtonText={
        commandMenuItemConfirmationModalConfig.confirmButtonText
      }
      confirmButtonColor={
        commandMenuItemConfirmationModalConfig.confirmButtonColor
      }
      AdditionalButtons={
        isDefined(linkButton) ? (
          <NavigationButton
            {...stylex.props(styles.centeredButton)}
            to={linkButton.to}
            onClick={() => emitConfirmationResult('cancel')}
            fullWidth
            variant="outline"
          >
            {linkButton.title}
          </NavigationButton>
        ) : undefined
      }
    />
  );
};
