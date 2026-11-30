import { Key } from 'ts-key-enum';
import type { PageFocusId } from '@/types/PageFocusId';
import { useHotkeysOnFocusedElement } from '@/ui/utilities/hotkey/hooks/useHotkeysOnFocusedElement';

export const useOnboardingStepEnterHotkey = ({
  focusId,
  onEnter,
}: {
  focusId: PageFocusId;
  onEnter: () => void;
}) =>
  useHotkeysOnFocusedElement({
    keys: Key.Enter,
    callback: (keyboardEvent) => {
      if (keyboardEvent.target instanceof HTMLButtonElement) {
        return;
      }
      onEnter();
    },
    focusId,
    dependencies: [onEnter],
    options: { preventDefault: false },
  });
