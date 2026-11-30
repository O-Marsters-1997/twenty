import type { Nullable, RecordGqlOperationFilter } from 'twenty-shared/types';
import type { ContextStoreTargetedRecordsRule } from '@/context-store/states/contextStoreTargetedRecordsRuleComponentState';
import type { EnrichedObjectMetadataItem } from '@/object-metadata/types/EnrichedObjectMetadataItem';
import type { ObjectRecord } from '@/object-record/types/ObjectRecord';
import type { WorkflowTrigger } from '@/workflow/types/Workflow';
import type {
  CommandMenuItemAvailabilityType,
  CommandMenuItemPayload,
  EngineComponentKey,
} from '~/generated-metadata/graphql';

export type HeadlessEngineCommandContextApi = {
  engineComponentKey: EngineComponentKey;
  contextStoreInstanceId: string;
  objectMetadataItem: Nullable<EnrichedObjectMetadataItem>;
  currentViewId: Nullable<string>;
  recordIndexId: Nullable<string>;
  hasAnySoftDeleteFilterOnView?: boolean;
  targetedRecordsRule: ContextStoreTargetedRecordsRule;
  selectedRecords: ObjectRecord[];
  graphqlFilter: Nullable<RecordGqlOperationFilter>;
  payload: Nullable<CommandMenuItemPayload>;
  navigationTargetObjectMetadataId: Nullable<string>;
  creationTargetObjectMetadataId?: string;
  isInSidePanel?: boolean;
};

export type HeadlessTriggerWorkflowVersionCommandContextApi =
  HeadlessEngineCommandContextApi & {
    workflowId: string;
    workflowVersionId: string;
    coreWorkflowId?: string;
    coreWorkflowVersionId?: string;
    trigger: WorkflowTrigger | null;
    availabilityType: CommandMenuItemAvailabilityType;
    availabilityObjectMetadataId?: string | null;
  };

export type HeadlessCommandContextApi =
  | HeadlessEngineCommandContextApi
  | HeadlessTriggerWorkflowVersionCommandContextApi;
