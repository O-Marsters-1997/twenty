import { useEffect, useRef } from 'react';
import { useSkipSyncEmailOnboardingStep } from '@/onboarding/hooks/useSkipSyncEmailOnboardingStep';

type SyncEmailsAutoSkipEffectProps = {
  onError: () => void;
};

export const SyncEmailsAutoSkipEffect = ({
  onError,
}: SyncEmailsAutoSkipEffectProps) => {
  const skipSyncEmailOnboardingStep = useSkipSyncEmailOnboardingStep();

  const hasSkippedRef = useRef(false);

  useEffect(() => {
    if (hasSkippedRef.current) {
      return;
    }
    hasSkippedRef.current = true;

    const skip = async () => {
      try {
        await skipSyncEmailOnboardingStep({ isAutoSkipped: true });
      } catch {
        onError();
      }
    };

    void skip();
  }, [skipSyncEmailOnboardingStep, onError]);

  return null;
};
