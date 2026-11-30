import { useStore } from 'jotai';
import { SidePanelPages } from 'twenty-shared/types';
import { IconVersions } from 'twenty-ui/icon';
import { v4 } from 'uuid';

import { useNavigateSidePanel } from '@/side-panel/hooks/useNavigateSidePanel';
import { sidePanelWorkflowVersionIdComponentState } from '@/side-panel/pages/workflow/states/sidePanelWorkflowVersionIdComponentState';

export const useOpenCoreWorkflowVersionSidePanel = () => {
  const store = useStore();
  const { navigateSidePanel } = useNavigateSidePanel();

  const openCoreWorkflowVersionSidePanel = ({
    coreWorkflowVersionId,
    pageTitle,
  }: {
    coreWorkflowVersionId: string;
    pageTitle: string;
  }) => {
    const pageId = v4();

    store.set(
      sidePanelWorkflowVersionIdComponentState.atomFamily({
        instanceId: pageId,
      }),
      coreWorkflowVersionId,
    );

    navigateSidePanel({
      page: SidePanelPages.WorkflowVersion,
      pageTitle,
      pageIcon: IconVersions,
      pageId,
    });
  };

  return { openCoreWorkflowVersionSidePanel };
};
