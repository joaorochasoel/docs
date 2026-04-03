import { TextInput, View, type TextInputProps } from 'react-native';
import { tv } from 'tailwind-variants';

import { Label } from './Label';

const inputVariants = tv({
  base: 'w-full rounded-lg border px-3 py-2.5 text-sm text-[#18181b] bg-white',
  variants: {
    hasError: {
      true: 'border-[#ef4444]',
      false: 'border-[#e4e4e7]',
    },
  },
  defaultVariants: {
    hasError: false,
  },
});

export interface InputProps extends TextInputProps {
  label?: string;
  hasError?: boolean;
}

export function Input({ label, hasError = false, className, ...props }: InputProps) {
  return (
    <View className="w-full gap-1.5">
      {label ? <Label>{label}</Label> : null}
      <TextInput
        className={inputVariants({ hasError, className })}
        placeholderTextColor="#a1a1aa"
        {...props}
      />
    </View>
  );
}
