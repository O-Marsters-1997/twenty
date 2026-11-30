import type {
  LineChartConfiguration,
  WidgetConfigurationType,
} from '~/generated-metadata/graphql';

export type TypedLineChartConfiguration = LineChartConfiguration & {
  configurationType: WidgetConfigurationType.LINE_CHART;
};
