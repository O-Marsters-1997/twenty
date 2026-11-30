import { isDefined } from 'twenty-shared/utils';
import { RecordFilterGroupsComponentInstanceContext } from '@/object-record/record-filter-group/states/context/RecordFilterGroupsComponentInstanceContext';
import { currentRecordFilterGroupsComponentState } from '@/object-record/record-filter-group/states/currentRecordFilterGroupsComponentState';
import type { RecordFilterGroup } from '@/object-record/record-filter-group/types/RecordFilterGroup';
import { createAtomComponentSelector } from '@/ui/utilities/state/jotai/utils/createAtomComponentSelector';

export const rootLevelRecordFilterGroupComponentSelector =
  createAtomComponentSelector<RecordFilterGroup | undefined>({
    key: 'rootLevelRecordFilterGroupComponentSelector',
    componentInstanceContext: RecordFilterGroupsComponentInstanceContext,
    get:
      (componentStateKey) =>
      ({ get }) => {
        const currentRecordFilterGroups = get(
          currentRecordFilterGroupsComponentState,
          componentStateKey,
        ) as RecordFilterGroup[];

        const rootLevelRecordFilterGroup = currentRecordFilterGroups.find(
          (recordFilterGroup) =>
            !isDefined(recordFilterGroup.parentRecordFilterGroupId),
        );

        return rootLevelRecordFilterGroup;
      },
  });
