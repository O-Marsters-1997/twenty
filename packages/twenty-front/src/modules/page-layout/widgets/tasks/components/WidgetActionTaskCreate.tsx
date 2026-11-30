import { CoreObjectNameSingular } from 'twenty-shared/types';
import { WidgetActionActivityCreate } from '@/page-layout/widgets/components/WidgetActionActivityCreate';

export const WidgetActionTaskCreate = () => (
  <WidgetActionActivityCreate
    activityObjectNameSingular={CoreObjectNameSingular.Task}
  />
);
