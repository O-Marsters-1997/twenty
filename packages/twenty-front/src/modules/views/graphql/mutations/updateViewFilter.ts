import { gql } from '@apollo/client';
import { VIEW_FILTER_FRAGMENT } from '@/views/graphql/fragments/viewFilterFragment';

export const UPDATE_VIEW_FILTER = gql`
  ${VIEW_FILTER_FRAGMENT}
  mutation UpdateViewFilter($input: UpdateViewFilterInput!) {
    updateViewFilter(input: $input) {
      ...ViewFilterFragment
    }
  }
`;
