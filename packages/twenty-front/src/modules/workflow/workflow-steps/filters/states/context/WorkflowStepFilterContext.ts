import { createContext } from 'react';
import type { FilterSettings } from '@/workflow/workflow-steps/filters/types/FilterSettings';

type WorkflowStepFilterContextType = {
  stepId: string;
  onFilterSettingsUpdate: (
    filterSettings: FilterSettings,
  ) => void | Promise<void>;
  readonly?: boolean;
};

export const WorkflowStepFilterContext =
  createContext<WorkflowStepFilterContextType>(
    {} as WorkflowStepFilterContextType,
  );
