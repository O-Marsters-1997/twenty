import { gql } from '@apollo/client';
import { VIEW_FIELD_FRAGMENT } from '@/views/graphql/fragments/viewFieldFragment';

export const UPDATE_VIEW_FIELD = gql`
  ${VIEW_FIELD_FRAGMENT}
  mutation UpdateViewField($input: UpdateViewFieldInput!) {
    updateViewField(input: $input) {
      ...ViewFieldFragment
    }
  }
`;
