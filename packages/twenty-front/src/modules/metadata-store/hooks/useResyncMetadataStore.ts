import { useStore } from 'jotai';
import { useCallback } from 'react';
import { metadataLoadedVersionState } from '@/metadata-store/states/metadataLoadedVersionState';

export const useResyncMetadataStore = () => {
  const store = useStore();

  const resyncMetadataStore = useCallback(() => {
    store.set(metadataLoadedVersionState.atom, (prev) => prev + 1);
  }, [store]);

  return { resyncMetadataStore };
};
