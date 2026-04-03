import { useCallback, useMemo, useState } from 'react';
import { Pressable, Text as RNText, View, type PressableProps } from 'react-native';
import { tv } from 'tailwind-variants';

const checkboxVariants = tv({
  slots: {
    box: 'h-5 w-5 items-center justify-center rounded border',
    mark: 'text-xs font-semibold',
  },
  variants: {
    checked: {
      true: {
        box: 'border-[#18181b] bg-[#18181b]',
        mark: 'text-white',
      },
      false: {
        box: 'border-[#d4d4d8] bg-white',
        mark: 'text-transparent',
      },
    },
    indeterminate: {
      true: {
        box: 'border-[#18181b] bg-[#18181b]',
        mark: 'text-white',
      },
    },
    disabled: {
      true: {
        box: 'opacity-50',
      },
    },
  },
  defaultVariants: {
    checked: false,
    indeterminate: false,
    disabled: false,
  },
});

export interface CheckboxProps extends Omit<PressableProps, 'onChange'> {
  checked?: boolean;
  defaultChecked?: boolean;
  indeterminate?: boolean;
  disabled?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

export function Checkbox({
  checked,
  defaultChecked = false,
  indeterminate = false,
  disabled = false,
  onCheckedChange,
  className,
  ...props
}: CheckboxProps) {
  const [uncontrolledChecked, setUncontrolledChecked] = useState(defaultChecked);
  const isControlled = checked !== undefined;
  const resolvedChecked = isControlled ? Boolean(checked) : uncontrolledChecked;

  const nextChecked = useMemo(() => !resolvedChecked, [resolvedChecked]);

  const handlePress = useCallback(() => {
    if (disabled) return;
    if (!isControlled) {
      setUncontrolledChecked(nextChecked);
    }
    onCheckedChange?.(nextChecked);
  }, [disabled, isControlled, nextChecked, onCheckedChange]);

  const { box, mark } = checkboxVariants({
    checked: resolvedChecked,
    indeterminate,
    disabled,
  });

  const symbol = indeterminate ? '−' : '✓';

  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: indeterminate ? 'mixed' : resolvedChecked, disabled }}
      disabled={disabled}
      onPress={handlePress}
      className={className}
      {...props}
    >
      <View className={box()}>
        <RNText className={mark()}>{resolvedChecked || indeterminate ? symbol : '✓'}</RNText>
      </View>
    </Pressable>
  );
}
