import { useCallback } from 'react';
import { CoreObjectNameSingular } from 'twenty-shared/types';
import type { Task } from '@/activities/types/Task';
import { useUpdateOneRecord } from '@/object-record/hooks/useUpdateOneRecord';

export const useCompleteTask = (task: Task) => {
  const { updateOneRecord } = useUpdateOneRecord();

  const completeTask = useCallback(
    async (value: boolean) => {
      const status = value ? 'DONE' : 'TODO';
      await updateOneRecord({
        objectNameSingular: CoreObjectNameSingular.Task,
        idToUpdate: task.id,
        updateOneRecordInput: {
          status,
        },
      });
    },
    [task.id, updateOneRecord],
  );

  return {
    completeTask,
  };
};
