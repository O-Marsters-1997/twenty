import { useMutation } from '@apollo/client/react';
import { useMemo } from 'react';
import { currentUserWorkspaceState } from '@/auth/states/currentUserWorkspaceState';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';
import {
  InitiateOtpProvisioningDocument,
  type TwoFactorAuthenticationMethodSummary,
} from '~/generated-metadata/graphql';

export const useCurrentUserWorkspaceTwoFactorAuthentication = () => {
  const currentUserWorkspace = useAtomStateValue(currentUserWorkspaceState);
  const [initiateCurrentUserWorkspaceOtpProvisioning] = useMutation(
    InitiateOtpProvisioningDocument,
  );

  const currentUserWorkspaceTwoFactorAuthenticationMethods = useMemo(() => {
    const methods: Record<string, TwoFactorAuthenticationMethodSummary> = {};

    (currentUserWorkspace?.twoFactorAuthenticationMethodSummary ?? []).forEach(
      (method) => (methods[method.strategy] = method),
    );

    return methods;
  }, [currentUserWorkspace]);

  return {
    currentUserWorkspaceTwoFactorAuthenticationMethods,
    initiateCurrentUserWorkspaceOtpProvisioning,
  };
};
