import { createAtomState } from '@/ui/utilities/state/jotai/utils/createAtomState';
import type { PublicWorkspaceData } from '~/generated-metadata/graphql';

export const workspacePublicDataState =
  createAtomState<PublicWorkspaceData | null>({
    key: 'workspacePublicDataState',
    defaultValue: null,
  });
