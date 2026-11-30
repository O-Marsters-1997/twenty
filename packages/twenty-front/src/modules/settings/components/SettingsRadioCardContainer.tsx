import * as stylex from '@stylexjs/stylex';
import type { IconComponent } from 'twenty-ui/icon';
import { RadioGroup } from 'twenty-ui/primitives/input';
import { spacing } from 'twenty-ui/theme/tokens.stylex';
import { SettingsRadioCard } from '@/settings/components/SettingsRadioCard';

const styles = stylex.create({
  radioCardContainer: {
    gap: spacing['--t-spacing-4'],
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
});

type SettingsRadioCardContainerProps = {
  onChange: (value: string) => void;
  value: string;
  options: Array<{
    value: string;
    title: string;
    description?: string;
    Icon?: IconComponent;
  }>;
};

export const SettingsRadioCardContainer = ({
  options,
  value,
  onChange,
}: SettingsRadioCardContainerProps) => {
  return (
    <RadioGroup
      value={value}
      onValueChange={onChange}
      render={<div {...stylex.props(styles.radioCardContainer)} />}
    >
      {options.map((option) => (
        <SettingsRadioCard
          key={option.value}
          value={option.value}
          title={option.title}
          description={option.description}
          Icon={option.Icon}
        />
      ))}
    </RadioGroup>
  );
};
