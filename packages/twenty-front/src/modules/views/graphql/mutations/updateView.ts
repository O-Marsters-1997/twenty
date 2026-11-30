import { gql } from '@apollo/client';
import { VIEW_FRAGMENT } from '@/views/graphql/fragments/viewFragment';

export const UPDATE_VIEW = gql`
  ${VIEW_FRAGMENT}
  mutation UpdateView($id: String!, $input: UpdateViewInput!) {
    updateView(id: $id, input: $input) {
      ...ViewFragment
    }
  }
`;
