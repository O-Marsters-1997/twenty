import { useMutation } from '@apollo/client/react';
import { useLingui } from '@lingui/react/macro';
import * as stylex from '@stylexjs/stylex';
import isEmpty from 'lodash.isempty';
import { useCallback, useEffect, useState } from 'react';
import { isDefined } from 'twenty-shared/utils';
import { spacing } from 'twenty-ui/theme/tokens.stylex';
import { useDebouncedCallback } from 'use-debounce';
import { currentWorkspaceState } from '@/auth/states/currentWorkspaceState';
import { SettingsTextInput } from '@/ui/input/components/SettingsTextInput';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';
import { useSetAtomState } from '@/ui/utilities/state/jotai/hooks/useSetAtomState';
import { UpdateWorkspaceDocument } from '~/generated-metadata/graphql';
import { logError } from '~/utils/logError';

const styles = stylex.create({
  comboInput: {
    columnGap: spacing['--t-spacing-4'],
    display: 'flex',
    flexDirection: 'row',
  },
});

type NameFieldProps = {
  autoSave?: boolean;
  onNameUpdate?: (name: string) => void;
};

export const NameField = ({
  autoSave = true,
  onNameUpdate,
}: NameFieldProps) => {
  const { t } = useLingui();
  const currentWorkspace = useAtomStateValue(currentWorkspaceState);
  const setCurrentWorkspace = useSetAtomState(currentWorkspaceState);

  const [displayName, setDisplayName] = useState(
    currentWorkspace?.displayName ?? '',
  );

  const [updateWorkspace] = useMutation(UpdateWorkspaceDocument);

  // TODO: Enhance this with react-web-hook-form (https://www.react-hook-form.com)
  const debouncedUpdate = useCallback(
    useDebouncedCallback(async (name: string) => {
      if (isEmpty(name)) return;
      setCurrentWorkspace((currentValue) => {
        if (currentValue === null) {
          return null;
        }

        return {
          ...currentValue,
          displayName: name,
        };
      });
      if (isDefined(onNameUpdate)) {
        onNameUpdate(displayName);
      }
      if (!autoSave || !name) {
        return;
      }
      try {
        const result = await updateWorkspace({
          variables: {
            input: {
              displayName: name,
            },
          },
        });

        if (
          isDefined(result.error) ||
          !isDefined(result.data?.updateWorkspace)
        ) {
          throw result.error;
        }
      } catch (error) {
        logError(error);
      }
    }, 500),
    [updateWorkspace, setCurrentWorkspace],
  );

  useEffect(() => {
    debouncedUpdate(displayName);
    return debouncedUpdate.cancel;
  }, [debouncedUpdate, displayName]);

  return (
    <div {...stylex.props(styles.comboInput)}>
      <SettingsTextInput
        instanceId="workspace-name"
        label={t`Name`}
        value={displayName}
        onChange={setDisplayName}
        placeholder={t`Apple`}
        fullWidth
      />
    </div>
  );
};
