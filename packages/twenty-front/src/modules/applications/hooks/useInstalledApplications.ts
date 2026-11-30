import { useQuery } from '@apollo/client/react';
import { useRefetchOnApplicationOperation } from '@/applications/hooks/useRefetchOnApplicationOperation';
import { applicationsSelector } from '@/applications/states/applicationsSelector';
import type { ApplicationWithoutRelation } from '@/applications/types/ApplicationWithoutRelation';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';
import { FindManyApplicationsDocument } from '~/generated-metadata/graphql';

export const useInstalledApplications = (): ApplicationWithoutRelation[] => {
  const { data, refetch } = useQuery(FindManyApplicationsDocument);

  useRefetchOnApplicationOperation({ refetch });

  const applications = useAtomStateValue(applicationsSelector);

  const queriedApplicationsById = new Map(
    (data?.findManyApplications ?? []).map((application) => [
      application.id,
      application,
    ]),
  );

  return applications.map((application) => {
    const queriedApplication = queriedApplicationsById.get(application.id);

    return {
      ...application,
      logoUrl: queriedApplication?.logoUrl,
      defaultRoleId: queriedApplication?.defaultRoleId,
    };
  });
};
