import { isNonEmptyString } from '@sniptt/guards';
import type { PageLayoutTab } from '@/page-layout/types/PageLayoutTab';

type AssertPageLayoutTabHasDefinedLayoutModeOrThrow = (
  tab: PageLayoutTab | undefined,
) => asserts tab is PageLayoutTab & {
  layoutMode: NonNullable<PageLayoutTab['layoutMode']>;
};

export const assertPageLayoutTabHasDefinedLayoutModeOrThrow: AssertPageLayoutTabHasDefinedLayoutModeOrThrow =
  (tab) => {
    if (!isNonEmptyString(tab?.layoutMode)) {
      throw new Error('Tab layout mode is not defined');
    }
  };
