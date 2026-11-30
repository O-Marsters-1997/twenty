import { gql } from '@apollo/client';
import { VIEW_FRAGMENT } from '@/views/graphql/fragments/viewFragment';

export const FIND_TABLE_WIDGET_VIEWS = gql`
  ${VIEW_FRAGMENT}
  query FindTableWidgetViews($viewTypes: [ViewType!]) {
    getViews(viewTypes: $viewTypes) {
      ...ViewFragment
    }
  }
`;
