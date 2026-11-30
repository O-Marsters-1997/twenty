import { createStore } from 'jotai';
import { clearAllSessionLocalStorageKeys } from '@/auth/utils/clearAllSessionLocalStorageKeys';

export let jotaiStore = createStore();

export const resetJotaiStore = () => {
  clearAllSessionLocalStorageKeys();

  jotaiStore = createStore();

  return jotaiStore;
};
