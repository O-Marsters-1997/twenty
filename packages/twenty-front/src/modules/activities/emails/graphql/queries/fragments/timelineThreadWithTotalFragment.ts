import { gql } from '@apollo/client';
import { timelineThreadFragment } from '@/activities/emails/graphql/queries/fragments/timelineThreadFragment';

export const timelineThreadWithTotalFragment = gql`
  fragment TimelineThreadsWithTotalFragment on TimelineThreadsWithTotal {
    totalNumberOfThreads
    relatedPersonIds
    timelineThreads {
      ...TimelineThreadFragment
    }
  }
  ${timelineThreadFragment}
`;
