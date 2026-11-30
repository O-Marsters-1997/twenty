import { isDefined } from 'twenty-shared/utils';
import { ObjectMetadataIcon } from '@/object-metadata/components/ObjectMetadataIcon';
import type { EnrichedObjectMetadataItem } from '@/object-metadata/types/EnrichedObjectMetadataItem';

export const RecordIndexPageHeaderIcon = ({
  objectMetadataItem,
}: {
  objectMetadataItem?: EnrichedObjectMetadataItem;
}) => {
  if (!isDefined(objectMetadataItem)) {
    return null;
  }

  return <ObjectMetadataIcon objectMetadataItem={objectMetadataItem} />;
};
