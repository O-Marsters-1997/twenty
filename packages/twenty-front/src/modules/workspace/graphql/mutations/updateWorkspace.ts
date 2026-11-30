import { gql } from '@apollo/client';
import { ROLE_FRAGMENT } from '@/settings/roles/graphql/fragments/roleFragment';

export const UPDATE_WORKSPACE = gql`
  ${ROLE_FRAGMENT}
  mutation UpdateWorkspace($input: UpdateWorkspaceInput!) {
    updateWorkspace(data: $input) {
      id
      subdomain
      displayName
      logo
      allowImpersonation
      isPublicInviteLinkEnabled
      isCampaignClickTrackingEnabled
      isCampaignOpenTrackingEnabled
      workspaceDiscoverability
      isGoogleAuthEnabled
      isPasswordAuthEnabled
      isTwoFactorAuthenticationEnforced
      isInternalMessagesImportEnabled
      defaultRole {
        ...RoleFragment
      }
    }
  }
`;
