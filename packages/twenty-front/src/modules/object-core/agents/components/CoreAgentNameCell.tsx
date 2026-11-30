import { isNonEmptyString } from '@sniptt/guards';
import { useIcons } from 'twenty-ui/icon';
import type { CoreAgent } from '@/object-core/agents/types/CoreAgent';
import { CoreObjectNameCell } from '@/object-core/components/cells/CoreObjectNameCell';

type CoreAgentNameCellProps = {
  agent: Pick<CoreAgent, 'id' | 'label' | 'icon'>;
};

export const CoreAgentNameCell = ({ agent }: CoreAgentNameCellProps) => {
  const { getIcon } = useIcons();

  return (
    <CoreObjectNameCell
      name={agent.label}
      avatarColorSeed={agent.id}
      avatarShape="square"
      Icon={getIcon(isNonEmptyString(agent.icon) ? agent.icon : 'IconLego')}
    />
  );
};
