import type { Nullable } from 'twenty-shared/types';
import type { FieldConfiguration } from '@/page-layout/types/FieldConfiguration';
import type {
  FieldsConfiguration,
  PageLayoutWidget as PageLayoutWidgetGenerated,
  WidgetConfiguration,
} from '~/generated-metadata/graphql';

export type PageLayoutWidget = Omit<
  PageLayoutWidgetGenerated,
  'objectMetadataId' | 'configuration'
> & {
  objectMetadataId?: Nullable<string>;
  configuration: WidgetConfiguration | FieldsConfiguration | FieldConfiguration;
  conditionalAvailabilityExpression?: Nullable<string>;
};
