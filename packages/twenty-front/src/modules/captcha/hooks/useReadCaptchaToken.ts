import { useStore } from 'jotai';
import { useCallback } from 'react';
import { isDefined } from 'twenty-shared/utils';
import { captchaTokenState } from '@/captcha/states/captchaTokenState';

export const useReadCaptchaToken = () => {
  const store = useStore();
  const readCaptchaToken = useCallback(() => {
    const existingCaptchaToken = store.get(captchaTokenState.atom);

    if (isDefined(existingCaptchaToken)) {
      return existingCaptchaToken;
    }
  }, [store]);

  return { readCaptchaToken };
};
