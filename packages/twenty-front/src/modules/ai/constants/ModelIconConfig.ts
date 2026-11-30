import {
  IconBrandGemini,
  IconBrandMistral,
  IconBrandXai,
  type IconComponent,
  IconModelClaude,
  IconProviderOpenai,
  IconRobot,
} from 'twenty-ui/icon';

import { ModelFamily } from '~/generated-metadata/graphql';

export type ModelIconConfigKey = ModelFamily | 'FALLBACK';

export const MODEL_ICON_CONFIG: Record<ModelIconConfigKey, IconComponent> = {
  [ModelFamily.GPT]: IconProviderOpenai,
  [ModelFamily.CLAUDE]: IconModelClaude,
  [ModelFamily.GEMINI]: IconBrandGemini,
  [ModelFamily.MISTRAL]: IconBrandMistral,
  [ModelFamily.GROK]: IconBrandXai,
  FALLBACK: IconRobot,
};
