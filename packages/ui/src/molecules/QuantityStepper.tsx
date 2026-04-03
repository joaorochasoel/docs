import { useEffect, useMemo, useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';

import { Text } from '../atoms/Text';

export interface QuantityStepperProps {
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  className?: string;
}

export function QuantityStepper({
  value,
  onValueChange,
  min = 0,
  max,
  step = 1,
  disabled = false,
  className,
}: QuantityStepperProps) {
  const [draftValue, setDraftValue] = useState(String(value));

  useEffect(() => {
    setDraftValue(String(value));
  }, [value]);

  const canDecrease = !disabled && value - step >= min;
  const canIncrease = !disabled && (max === undefined || value + step <= max);
  const numberRegex = useMemo(() => /^-?\d*$/, []);

  const clampValue = (next: number) => {
    if (next < min) return min;
    if (max !== undefined && next > max) return max;
    return next;
  };

  const commitDraft = () => {
    const parsed = Number.parseInt(draftValue, 10);
    if (Number.isNaN(parsed)) {
      setDraftValue(String(value));
      return;
    }
    const next = clampValue(parsed);
    setDraftValue(String(next));
    if (next !== value) {
      onValueChange(next);
    }
  };

  return (
    <View className={['h-8 flex-row items-center rounded-md border border-[#e4e4e7]', className].filter(Boolean).join(' ')}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Diminuir"
        disabled={!canDecrease}
        onPress={() => onValueChange(value - step)}
        className="h-full items-center justify-center px-2 active:opacity-70"
      >
        <Text variant="caption" className="text-[#71717a]">-</Text>
      </Pressable>

      <TextInput
        value={draftValue}
        editable={!disabled}
        onChangeText={(nextText) => {
          if (numberRegex.test(nextText)) {
            setDraftValue(nextText);
          }
        }}
        onBlur={commitDraft}
        onSubmitEditing={commitDraft}
        keyboardType="number-pad"
        selectTextOnFocus
        textAlign="center"
        className="h-full min-w-10 border-x border-[#f4f4f5] bg-[#fafafa] px-2 text-xs font-medium text-[#18181b]"
      />

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Aumentar"
        disabled={!canIncrease}
        onPress={() => onValueChange(value + step)}
        className="h-full items-center justify-center px-2 active:opacity-70"
      >
        <Text variant="caption" className="text-[#71717a]">+</Text>
      </Pressable>
    </View>
  );
}
