import { isObject } from '@sniptt/guards';
import type { RecordGqlFields } from 'twenty-shared/types';
import { isDefined, isNonEmptyArray } from 'twenty-shared/utils';
import type { ObjectRecord } from '@/object-record/types/ObjectRecord';
export const filterRecordOnGqlFields = ({
  record,
  recordGqlFields,
}: {
  record: ObjectRecord;
  recordGqlFields: RecordGqlFields;
}): Partial<ObjectRecord> => {
  return Object.fromEntries(
    Object.entries(record)
      .map(([key, value]) => {
        const gqlFieldValue = recordGqlFields[key];

        if (!isDefined(gqlFieldValue)) {
          return undefined;
        }

        if (gqlFieldValue === true) {
          return [key, value];
        }

        if (isNonEmptyArray(value)) {
          return [
            key,
            value.map((item: unknown) => {
              if (!isDefined(item) || typeof item !== 'object') {
                return item;
              }

              return filterRecordOnGqlFields({
                record: item as ObjectRecord,
                recordGqlFields: gqlFieldValue,
              });
            }),
          ];
        }

        if (isObject(value)) {
          return [
            key,
            filterRecordOnGqlFields({
              record: value as ObjectRecord,
              recordGqlFields: gqlFieldValue,
            }),
          ];
        }

        return [key, value];
      })
      .filter(isDefined),
  ) as Partial<ObjectRecord>;
};
