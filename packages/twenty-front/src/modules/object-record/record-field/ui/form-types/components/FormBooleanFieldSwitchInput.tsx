import * as stylex from '@stylexjs/stylex';
import { useId } from 'react';
import { Field, Switch } from 'twenty-ui/primitives/input';
import {
  backgroundTransparent,
  borderColor,
  borderRadius,
  fontColor,
  fontSize,
  spacing,
} from 'twenty-ui/theme/tokens.stylex';
import { FormFieldInputInnerContainer } from '@/object-record/record-field/ui/form-types/components/FormFieldInputInnerContainer';
import { FormFieldInputRowContainer } from '@/object-record/record-field/ui/form-types/components/FormFieldInputRowContainer';
import { FormFieldInputContainer } from '@/ui/input/components/FormFieldInputContainer';

type FormBooleanFieldSwitchInputProps = {
  label?: string;
  description: string;
  hint?: string;
  value: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
};

const styles = stylex.create({
  description: {
    overflow: 'hidden',
    alignItems: 'center',
    color: fontColor['--t-font-color-secondary'],
    display: 'flex',
    fontSize: fontSize['--t-font-size-md'],
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    paddingLeft: spacing['--t-spacing-2'],
  },
  switchContainer: {
    backgroundColor:
      backgroundTransparent['--t-background-transparent-lighter'],
    display: 'flex',
    borderBottomColor: borderColor['--t-border-color-medium'],
    borderBottomRightRadius: borderRadius['--t-border-radius-md'],
    borderBottomStyle: 'solid',
    borderBottomWidth: '1px',
    borderRightColor: borderColor['--t-border-color-medium'],
    borderRightStyle: 'solid',
    borderRightWidth: '1px',
    borderTopColor: borderColor['--t-border-color-medium'],
    borderTopRightRadius: borderRadius['--t-border-radius-md'],
    borderTopStyle: 'solid',
    borderTopWidth: '1px',
    paddingBottom: spacing['--t-spacing-2'],
    paddingRight: spacing['--t-spacing-2'],
    paddingTop: spacing['--t-spacing-2'],
  },
});

export const FormBooleanFieldSwitchInput = ({
  label,
  description,
  hint,
  value,
  onChange,
  disabled,
}: FormBooleanFieldSwitchInputProps) => {
  const instanceId = useId();
  const descriptionId = `${instanceId}-description`;

  return (
    <FormFieldInputContainer>
      {label ? <Field.Label>{label}</Field.Label> : null}

      <FormFieldInputRowContainer>
        <FormFieldInputInnerContainer
          formFieldInputInstanceId={instanceId}
          hasRightElement
          preventFocusStackUpdate
        >
          <span id={descriptionId} {...stylex.props(styles.description)}>
            {description}
          </span>
        </FormFieldInputInnerContainer>

        <div {...stylex.props(styles.switchContainer)}>
          <Switch
            aria-labelledby={descriptionId}
            checked={value}
            onCheckedChange={(checked) => onChange(checked)}
            disabled={disabled}
            size="sm"
          />
        </div>
      </FormFieldInputRowContainer>

      {hint && <Field.Description>{hint}</Field.Description>}
    </FormFieldInputContainer>
  );
};
