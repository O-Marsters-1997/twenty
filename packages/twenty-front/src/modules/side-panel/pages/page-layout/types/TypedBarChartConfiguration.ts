import type {
  BarChartConfiguration,
  WidgetConfigurationType,
} from '~/generated-metadata/graphql';

export type TypedBarChartConfiguration = BarChartConfiguration & {
  configurationType: WidgetConfigurationType.BAR_CHART;
};
