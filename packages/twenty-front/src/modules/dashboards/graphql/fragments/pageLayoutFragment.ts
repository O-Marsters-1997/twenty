import { gql } from '@apollo/client';
import { PAGE_LAYOUT_TAB_FRAGMENT } from '@/dashboards/graphql/fragments/pageLayoutTabFragment';

export const PAGE_LAYOUT_FRAGMENT = gql`
  ${PAGE_LAYOUT_TAB_FRAGMENT}
  fragment PageLayoutFragment on PageLayout {
    id
    applicationId
    name
    objectMetadataId
    type
    universalIdentifier
    isSystemSideEffect
    isFirstTabPinned
    defaultTabToFocusOnMobileAndSidePanelId
    createdAt
    updatedAt
    tabs {
      ...PageLayoutTabFragment
    }
  }
`;
