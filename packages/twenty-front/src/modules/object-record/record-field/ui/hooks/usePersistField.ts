import { useStore } from 'jotai';
import { useCallback } from 'react';
import { isDefined } from 'twenty-shared/utils';
import { useObjectMetadataItemById } from '@/object-metadata/hooks/useObjectMetadataItemById';
import { useObjectMetadataItems } from '@/object-metadata/hooks/useObjectMetadataItems';
import { getRecordFromRecordNode } from '@/object-record/cache/utils/getRecordFromRecordNode';
import { useUpdateOneRecord } from '@/object-record/hooks/useUpdateOneRecord';
import { buildMorphRelationUpdateInput } from '@/object-record/record-field/ui/meta-types/input/utils/buildMorphRelationUpdateInput';
import type { FieldDefinition } from '@/object-record/record-field/ui/types/FieldDefinition';
import type {
  FieldMetadata,
  FieldMorphRelationMetadata,
  FieldRelationMetadata,
} from '@/object-record/record-field/ui/types/FieldMetadata';
import { isFieldAddress } from '@/object-record/record-field/ui/types/guards/isFieldAddress';
import { isFieldAddressValue } from '@/object-record/record-field/ui/types/guards/isFieldAddressValue';
import { isFieldArray } from '@/object-record/record-field/ui/types/guards/isFieldArray';
import { isFieldArrayValue } from '@/object-record/record-field/ui/types/guards/isFieldArrayValue';
import { isFieldBoolean } from '@/object-record/record-field/ui/types/guards/isFieldBoolean';
import { isFieldBooleanValue } from '@/object-record/record-field/ui/types/guards/isFieldBooleanValue';
import { isFieldCurrency } from '@/object-record/record-field/ui/types/guards/isFieldCurrency';
import { isFieldCurrencyValue } from '@/object-record/record-field/ui/types/guards/isFieldCurrencyValue';
import { isFieldDate } from '@/object-record/record-field/ui/types/guards/isFieldDate';
import { isFieldDateTime } from '@/object-record/record-field/ui/types/guards/isFieldDateTime';
import { isFieldDateTimeValue } from '@/object-record/record-field/ui/types/guards/isFieldDateTimeValue';
import { isFieldDateValue } from '@/object-record/record-field/ui/types/guards/isFieldDateValue';
import { isFieldEmails } from '@/object-record/record-field/ui/types/guards/isFieldEmails';
import { isFieldEmailsValue } from '@/object-record/record-field/ui/types/guards/isFieldEmailsValue';
import { isFieldFiles } from '@/object-record/record-field/ui/types/guards/isFieldFiles';
import { isFieldFilesValue } from '@/object-record/record-field/ui/types/guards/isFieldFilesValue';
import { isFieldFullName } from '@/object-record/record-field/ui/types/guards/isFieldFullName';
import { isFieldFullNameValue } from '@/object-record/record-field/ui/types/guards/isFieldFullNameValue';
import { isFieldLinks } from '@/object-record/record-field/ui/types/guards/isFieldLinks';
import { isFieldLinksValue } from '@/object-record/record-field/ui/types/guards/isFieldLinksValue';
import { isFieldMorphRelationManyToOne } from '@/object-record/record-field/ui/types/guards/isFieldMorphRelationManyToOne';
import { isFieldMultiSelect } from '@/object-record/record-field/ui/types/guards/isFieldMultiSelect';
import { isFieldMultiSelectValue } from '@/object-record/record-field/ui/types/guards/isFieldMultiSelectValue';
import { isFieldNumber } from '@/object-record/record-field/ui/types/guards/isFieldNumber';
import { isFieldNumberValue } from '@/object-record/record-field/ui/types/guards/isFieldNumberValue';
import { isFieldPhones } from '@/object-record/record-field/ui/types/guards/isFieldPhones';
import { isFieldPhonesValue } from '@/object-record/record-field/ui/types/guards/isFieldPhonesValue';
import { isFieldRating } from '@/object-record/record-field/ui/types/guards/isFieldRating';
import { isFieldRatingValue } from '@/object-record/record-field/ui/types/guards/isFieldRatingValue';
import { isFieldRawJson } from '@/object-record/record-field/ui/types/guards/isFieldRawJson';
import { isFieldRawJsonValue } from '@/object-record/record-field/ui/types/guards/isFieldRawJsonValue';
import { isFieldRelationManyToOne } from '@/object-record/record-field/ui/types/guards/isFieldRelationManyToOne';
import { isFieldRelationManyToOneValue } from '@/object-record/record-field/ui/types/guards/isFieldRelationManyToOneValue';
import { isFieldRichText } from '@/object-record/record-field/ui/types/guards/isFieldRichText';
import { isFieldRichTextValue } from '@/object-record/record-field/ui/types/guards/isFieldRichTextValue';
import { isFieldSelect } from '@/object-record/record-field/ui/types/guards/isFieldSelect';
import { isFieldSelectValue } from '@/object-record/record-field/ui/types/guards/isFieldSelectValue';
import { isFieldText } from '@/object-record/record-field/ui/types/guards/isFieldText';
import { isFieldTextValue } from '@/object-record/record-field/ui/types/guards/isFieldTextValue';
import { useUpsertRecordsInStore } from '@/object-record/record-store/hooks/useUpsertRecordsInStore';
import { recordStoreFamilySelector } from '@/object-record/record-store/states/selectors/recordStoreFamilySelector';
import { getForeignKeyNameFromRelationFieldName } from '@/object-record/utils/getForeignKeyNameFromRelationFieldName';
import { isDeeplyEqual } from '~/utils/isDeeplyEqual';

export const usePersistField = ({
  objectMetadataItemId,
}: {
  objectMetadataItemId: string;
}) => {
  const { objectMetadataItem } = useObjectMetadataItemById({
    objectId: objectMetadataItemId,
  });

  const { objectMetadataItems } = useObjectMetadataItems();

  const { updateOneRecord } = useUpdateOneRecord();

  const store = useStore();
  const { upsertRecordsInStore } = useUpsertRecordsInStore();

  const persistField = useCallback(
    async ({
      recordId,
      fieldDefinition,
      valueToPersist,
    }: {
      recordId: string;
      fieldDefinition: FieldDefinition<FieldMetadata>;
      valueToPersist: unknown;
    }) => {
      const fieldIsRelationManyToOne =
        isFieldRelationManyToOne(
          fieldDefinition as FieldDefinition<FieldRelationMetadata>,
        ) && isFieldRelationManyToOneValue(valueToPersist);

      const fieldIsMorphRelationManyToOne =
        isFieldMorphRelationManyToOne(
          fieldDefinition as FieldDefinition<FieldMorphRelationMetadata>,
        ) && isFieldRelationManyToOneValue(valueToPersist);

      const fieldIsText =
        isFieldText(fieldDefinition) && isFieldTextValue(valueToPersist);

      const fieldIsEmails =
        isFieldEmails(fieldDefinition) && isFieldEmailsValue(valueToPersist);

      const fieldIsDateTime =
        isFieldDateTime(fieldDefinition) &&
        isFieldDateTimeValue(valueToPersist);

      const fieldIsDate =
        isFieldDate(fieldDefinition) && isFieldDateValue(valueToPersist);

      const fieldIsLinks =
        isFieldLinks(fieldDefinition) && isFieldLinksValue(valueToPersist);

      const fieldIsBoolean =
        isFieldBoolean(fieldDefinition) && isFieldBooleanValue(valueToPersist);

      const fieldIsRating =
        isFieldRating(fieldDefinition) && isFieldRatingValue(valueToPersist);

      const fieldIsNumber =
        isFieldNumber(fieldDefinition) && isFieldNumberValue(valueToPersist);

      const fieldIsCurrency =
        isFieldCurrency(fieldDefinition) &&
        isFieldCurrencyValue(valueToPersist);

      const fieldIsFullName =
        isFieldFullName(fieldDefinition) &&
        isFieldFullNameValue(valueToPersist);

      const fieldIsPhones =
        isFieldPhones(fieldDefinition) && isFieldPhonesValue(valueToPersist);

      const fieldIsSelect =
        isFieldSelect(fieldDefinition) && isFieldSelectValue(valueToPersist);

      const fieldIsMultiSelect =
        isFieldMultiSelect(fieldDefinition) &&
        isFieldMultiSelectValue(valueToPersist);

      const fieldIsAddress =
        isFieldAddress(fieldDefinition) && isFieldAddressValue(valueToPersist);

      const fieldIsRawJson =
        isFieldRawJson(fieldDefinition) && isFieldRawJsonValue(valueToPersist);

      const fieldIsRichText =
        isFieldRichText(fieldDefinition) &&
        isFieldRichTextValue(valueToPersist);

      const fieldIsArray =
        isFieldArray(fieldDefinition) && isFieldArrayValue(valueToPersist);

      const fieldIsFiles =
        isFieldFiles(fieldDefinition) && isFieldFilesValue(valueToPersist);

      const fieldIsUIReadOnly = !(
        fieldDefinition.metadata.isUIEditable ?? true
      );

      if (fieldIsRawJson && fieldIsUIReadOnly) {
        return;
      }

      const isValuePersistable =
        fieldIsMorphRelationManyToOne ||
        fieldIsRelationManyToOne ||
        fieldIsText ||
        fieldIsBoolean ||
        fieldIsEmails ||
        fieldIsRating ||
        fieldIsNumber ||
        fieldIsDateTime ||
        fieldIsDate ||
        fieldIsPhones ||
        fieldIsLinks ||
        fieldIsCurrency ||
        fieldIsFullName ||
        fieldIsSelect ||
        fieldIsMultiSelect ||
        fieldIsAddress ||
        fieldIsRawJson ||
        fieldIsArray ||
        fieldIsFiles ||
        fieldIsRichText;

      if (isValuePersistable) {
        const fieldName = fieldDefinition.metadata.fieldName;

        const currentValue = store.get(
          recordStoreFamilySelector.selectorFamily({ recordId, fieldName }),
        ) as { id?: string } | null | undefined;

        if (fieldIsRelationManyToOne) {
          if (valueToPersist?.id === currentValue?.id) {
            return;
          }

          const newRecord = await updateOneRecord({
            objectNameSingular: objectMetadataItem.nameSingular,
            idToUpdate: recordId,
            updateOneRecordInput: {
              [getForeignKeyNameFromRelationFieldName(fieldName)]:
                valueToPersist?.id ?? null,
            },
          });

          upsertRecordsInStore({
            partialRecords: [
              getRecordFromRecordNode({
                recordNode: newRecord,
              }),
            ],
            recordGqlFields: {
              [getForeignKeyNameFromRelationFieldName(fieldName)]: true,
            },
          });
          return;
        }

        if (fieldIsMorphRelationManyToOne) {
          if (
            isDefined(valueToPersist) &&
            valueToPersist.id === currentValue?.id
          ) {
            return;
          }

          const morphMetadata = (
            fieldDefinition as FieldDefinition<FieldMorphRelationMetadata>
          ).metadata;

          const { updateInput, allMorphForeignKeysNulled } =
            buildMorphRelationUpdateInput({
              morphRelations: morphMetadata.morphRelations,
              fieldName,
              relationType: morphMetadata.relationType,
              objectMetadataItems,
              targetRecordId: valueToPersist?.id,
              targetObjectMetadataId: valueToPersist?.objectMetadataId,
            });

          const newRecord = await updateOneRecord({
            objectNameSingular: objectMetadataItem.nameSingular,
            idToUpdate: recordId,
            updateOneRecordInput: updateInput,
          });

          const morphForeignKeyGqlFields: Record<string, true> = {};

          for (const key of Object.keys(allMorphForeignKeysNulled)) {
            morphForeignKeyGqlFields[key] = true;
          }

          upsertRecordsInStore({
            partialRecords: [
              {
                ...getRecordFromRecordNode({ recordNode: newRecord }),
                ...allMorphForeignKeysNulled,
                ...updateInput,
              },
            ],
            recordGqlFields: morphForeignKeyGqlFields,
          });

          return;
        }

        if (isDeeplyEqual(valueToPersist, currentValue)) {
          return;
        }

        updateOneRecord({
          objectNameSingular: objectMetadataItem.nameSingular,
          idToUpdate: recordId,
          updateOneRecordInput: {
            [fieldName]: valueToPersist,
          },
        });

        store.set(
          recordStoreFamilySelector.selectorFamily({ recordId, fieldName }),
          valueToPersist,
        );
      } else {
        throw new Error(
          `Invalid value to persist: ${JSON.stringify(
            valueToPersist,
          )} for type : ${
            fieldDefinition.type
          }, type may not be implemented in usePersistField.`,
        );
      }
    },
    [
      objectMetadataItem?.nameSingular,
      objectMetadataItems,
      store,
      updateOneRecord,
      upsertRecordsInStore,
    ],
  );

  return persistField;
};
