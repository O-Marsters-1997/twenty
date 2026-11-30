import { useStore } from 'jotai';
import { useCallback } from 'react';
import { isDefined } from 'twenty-shared/utils';
import { currentRecordFiltersComponentState } from '@/object-record/record-filter/states/currentRecordFiltersComponentState';
import { currentRecordFilterGroupsComponentState } from '@/object-record/record-filter-group/states/currentRecordFilterGroupsComponentState';
import { usePageLayoutSidePanelTarget } from '@/side-panel/pages/page-layout/hooks/usePageLayoutSidePanelTarget';
import { useWidgetInEditMode } from '@/side-panel/pages/page-layout/hooks/useWidgetInEditMode';
import { getChartFiltersSettingsInstanceId } from '@/side-panel/pages/page-layout/utils/getChartFiltersSettingsInstanceId';
import { hasInitializedCurrentRecordFilterGroupsComponentFamilyState } from '@/views/states/hasInitializedCurrentRecordFilterGroupsComponentFamilyState';
import { hasInitializedCurrentRecordFiltersComponentFamilyState } from '@/views/states/hasInitializedCurrentRecordFiltersComponentFamilyState';

export const useResetChartDraftFiltersSettings = () => {
  const store = useStore();
  const { pageLayoutId } = usePageLayoutSidePanelTarget();

  const { widgetInEditMode } = useWidgetInEditMode(pageLayoutId);

  const resetChartDraftFiltersSettings = useCallback(
    (objectMetadataItemId: string) => {
      if (!isDefined(widgetInEditMode)) {
        return;
      }

      const { instanceId } = getChartFiltersSettingsInstanceId({
        widgetId: widgetInEditMode.id,
        objectMetadataItemId: objectMetadataItemId,
      });

      store.set(
        hasInitializedCurrentRecordFilterGroupsComponentFamilyState.atomFamily({
          familyKey: {},
          instanceId,
        }),
        false,
      );

      store.set(
        hasInitializedCurrentRecordFiltersComponentFamilyState.atomFamily({
          familyKey: {},
          instanceId,
        }),
        false,
      );

      store.set(
        currentRecordFiltersComponentState.atomFamily({ instanceId }),
        [],
      );
      store.set(
        currentRecordFilterGroupsComponentState.atomFamily({ instanceId }),
        [],
      );
    },
    [widgetInEditMode, store],
  );

  return {
    resetChartDraftFiltersSettings,
  };
};
