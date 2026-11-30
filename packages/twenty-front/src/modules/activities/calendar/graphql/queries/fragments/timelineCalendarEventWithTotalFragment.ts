import { gql } from '@apollo/client';
import { timelineCalendarEventFragment } from '@/activities/calendar/graphql/queries/fragments/timelineCalendarEventFragment';

export const timelineCalendarEventWithTotalFragment = gql`
  fragment TimelineCalendarEventsWithTotalFragment on TimelineCalendarEventsWithTotal {
    totalNumberOfCalendarEvents
    relatedPersonIds
    timelineCalendarEvents {
      ...TimelineCalendarEventFragment
    }
  }
  ${timelineCalendarEventFragment}
`;
