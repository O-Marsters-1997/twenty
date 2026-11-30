import { useMutation } from '@apollo/client/react';
import { useToast } from 'twenty-ui/components/feedback';
import { getToastOptionsFromError } from '@/error-handler/utils/getToastOptionsFromError';
import {
  GetWorkspaceInvitationsDocument,
  ResendWorkspaceInvitationDocument,
  type ResendWorkspaceInvitationMutationVariables,
} from '~/generated-metadata/graphql';

export const useResendWorkspaceInvitation = () => {
  const [resendWorkspaceInvitationMutation] = useMutation(
    ResendWorkspaceInvitationDocument,
  );

  const { enqueueToast } = useToast();

  const resendInvitation = async ({
    appTokenId,
  }: ResendWorkspaceInvitationMutationVariables) => {
    return await resendWorkspaceInvitationMutation({
      variables: {
        appTokenId,
      },
      refetchQueries: [GetWorkspaceInvitationsDocument],
      onError: (error) => {
        enqueueToast(getToastOptionsFromError({ error }));
      },
    });
  };

  return {
    resendInvitation,
  };
};
