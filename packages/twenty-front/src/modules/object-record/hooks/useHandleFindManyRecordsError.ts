import type { ErrorLike } from '@apollo/client';
import { useCallback } from 'react';
import { useToast } from 'twenty-ui/components/feedback';
import { getToastOptionsFromError } from '@/error-handler/utils/getToastOptionsFromError';
import type { EnrichedObjectMetadataItem } from '@/object-metadata/types/EnrichedObjectMetadataItem';
import { logError } from '~/utils/logError';

export const useHandleFindManyRecordsError = ({
  handleError,
  objectMetadataItem,
}: {
  objectMetadataItem: EnrichedObjectMetadataItem;
  handleError?: (error?: Error) => void;
}) => {
  const { enqueueToast } = useToast();

  const handleFindManyRecordsError = useCallback(
    (error: ErrorLike) => {
      logError(
        `useFindManyRecords for "${objectMetadataItem.namePlural}" error : ` +
          error,
      );
      enqueueToast(getToastOptionsFromError({ error }));
      handleError?.(error as Error);
    },
    [enqueueToast, handleError, objectMetadataItem.namePlural],
  );

  return {
    handleFindManyRecordsError,
  };
};
