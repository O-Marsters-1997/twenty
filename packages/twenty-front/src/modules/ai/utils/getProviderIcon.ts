import type { IconComponent } from 'twenty-ui/icon';

import { PROVIDER_ICON_CONFIG } from '@/ai/constants/ProviderIconConfig';
import { getModelsDevLogoIcon } from '@/ai/utils/getModelsDevLogoIcon';
import { isKnownProviderId } from '@/ai/utils/isKnownProviderId';

export const getProviderIcon = (providerType: string): IconComponent =>
  isKnownProviderId(providerType)
    ? PROVIDER_ICON_CONFIG[providerType].Icon
    : getModelsDevLogoIcon(providerType);
