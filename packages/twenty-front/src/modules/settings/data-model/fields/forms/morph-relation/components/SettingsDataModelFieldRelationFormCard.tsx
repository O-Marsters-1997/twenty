import { useFormContext } from 'react-hook-form';
import { isDefined } from 'twenty-shared/utils';
import { useIsMobile } from 'twenty-ui/utilities';
import { useObjectMetadataItems } from '@/object-metadata/hooks/useObjectMetadataItems';
import { SettingsDataModelPreviewFormCard } from '@/settings/data-model/components/SettingsDataModelPreviewFormCard';
import { RELATION_TYPES } from '@/settings/data-model/constants/RelationTypes';
import {
  type SettingsDataModelFieldMorphRelationFormValues,
  SettingsDataModelFieldRelationForm,
} from '@/settings/data-model/fields/forms/morph-relation/components/SettingsDataModelFieldRelationForm';
import { SettingsDataModelFieldRelationJunctionForm } from '@/settings/data-model/fields/forms/morph-relation/components/SettingsDataModelFieldRelationJunctionForm';
import { SettingsDataModelFieldRelationPreviewContent } from '@/settings/data-model/fields/forms/morph-relation/components/SettingsDataModelFieldRelationPreviewContent';
import { SettingsDataModelRelationPreviewImage } from '@/settings/data-model/fields/forms/morph-relation/components/SettingsDataModelFieldRelationPreviewImageCard';
import { SettingsDataModelRelationFieldPreviewSubWidget } from '@/settings/data-model/fields/preview/components/SettingsDataModelRelationFieldPreviewSubWidget';
import type { SettingsDataModelFieldEditFormValues } from '@/settings/data-model/types/SettingsDataModelFieldEditFormValues';
import { FieldMetadataType, RelationType } from '~/generated-metadata/graphql';

type SettingsDataModelFieldRelationFormCardProps = {
  existingFieldMetadataId: string;
  objectNameSingular: string;
  disabled?: boolean;
};

export const SettingsDataModelFieldRelationFormCard = ({
  existingFieldMetadataId,
  objectNameSingular,
  disabled = false,
}: SettingsDataModelFieldRelationFormCardProps) => {
  const { watch } = useFormContext<
    SettingsDataModelFieldMorphRelationFormValues &
      SettingsDataModelFieldEditFormValues
  >();
  const isMobile = useIsMobile();

  const { objectMetadataItems } = useObjectMetadataItems();

  const sourceObjectMetadataItem = objectMetadataItems.find(
    (item) => item.nameSingular === objectNameSingular,
  );

  if (!sourceObjectMetadataItem) {
    throw new Error('Object not found.');
  }

  const relationObjectMetadataIds: string[] = watch(
    'morphRelationObjectMetadataIds',
    [],
  );

  const relationObjectMetadataItems = relationObjectMetadataIds
    .map((relationObjectMetadataId) =>
      objectMetadataItems.find((item) => item.id === relationObjectMetadataId),
    )
    .filter(isDefined);

  const fallbackRelationObjectMetadataItem = objectMetadataItems[0];

  const relationType: RelationType = watch(
    'relationType',
    RelationType.ONE_TO_MANY,
  );

  const relationTypeConfig = RELATION_TYPES[relationType];

  const oppositeRelationType =
    relationType === RelationType.MANY_TO_ONE
      ? RelationType.ONE_TO_MANY
      : RelationType.MANY_TO_ONE;

  return (
    <SettingsDataModelPreviewFormCard
      preview={
        <SettingsDataModelFieldRelationPreviewContent isMobile={isMobile}>
          <SettingsDataModelRelationFieldPreviewSubWidget
            fieldMetadataItem={{
              icon: watch('icon'),
              label: watch('label'),
              type: FieldMetadataType.RELATION,
              settings: {
                relationType,
                joinColumnName: 'previewJoinColumnId',
              },
            }}
            shrink
            objectNameSingulars={[objectNameSingular]}
            fieldPreviewTargetObjectNameSingular={
              relationObjectMetadataItems[0]?.nameSingular ??
              fallbackRelationObjectMetadataItem.nameSingular
            }
            pluralizeLabel={watch('relationType') === RelationType.MANY_TO_ONE}
          />
          <SettingsDataModelRelationPreviewImage
            src={relationTypeConfig.imageSrc}
            flip={relationTypeConfig.isImageFlipped}
            alt={relationTypeConfig.label}
            isMobile={isMobile}
          />
          <SettingsDataModelRelationFieldPreviewSubWidget
            fieldMetadataItem={{
              icon: watch('iconOnDestination'),
              label: watch('targetFieldLabel'),
              type: FieldMetadataType.RELATION,
              settings: {
                relationType: oppositeRelationType,
                joinColumnName: 'previewJoinColumnId',
              },
            }}
            shrink
            objectNameSingulars={
              relationObjectMetadataItems.length > 0
                ? relationObjectMetadataItems.map((item) => item.nameSingular)
                : [fallbackRelationObjectMetadataItem.nameSingular]
            }
            fieldPreviewTargetObjectNameSingular={objectNameSingular}
            pluralizeLabel={watch('relationType') !== RelationType.MANY_TO_ONE}
          />
        </SettingsDataModelFieldRelationPreviewContent>
      }
      form={
        <>
          <SettingsDataModelFieldRelationForm
            existingFieldMetadataId={existingFieldMetadataId}
            sourceObjectMetadataId={sourceObjectMetadataItem?.id}
            disabled={disabled}
          />
          <SettingsDataModelFieldRelationJunctionForm
            objectNameSingular={objectNameSingular}
            existingFieldMetadataId={existingFieldMetadataId}
            disabled={disabled}
          />
        </>
      }
    />
  );
};
