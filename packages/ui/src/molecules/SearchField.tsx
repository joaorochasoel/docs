import type { ReactNode } from 'react';
import { Pressable, TextInput, View, type TextInputProps } from 'react-native';

import { Text } from '../atoms/Text';

export interface SearchFieldProps extends Omit<TextInputProps, 'onChange'> {
  leading?: ReactNode;
  trailing?: ReactNode;
  onClear?: () => void;
  clearLabel?: string;
  containerClassName?: string;
}

export function SearchField({
  leading,
  trailing,
  onClear,
  clearLabel = 'Limpar busca',
  value,
  containerClassName,
  className,
  placeholder = 'Buscar...',
  ...props
}: SearchFieldProps) {
  const hasValue = typeof value === 'string' && value.length > 0;

  return (
    <View className={['w-full flex-row items-center gap-2', containerClassName].filter(Boolean).join(' ')}>
      <View className="flex-1 flex-row items-center gap-2 rounded-lg border border-[#e4e4e7] bg-[#fafafa] px-3">
        {leading ? <View>{leading}</View> : null}
        <TextInput
          value={value}
          placeholder={placeholder}
          placeholderTextColor="#a1a1aa"
          className={['flex-1 py-2.5 text-sm text-[#18181b]', className].filter(Boolean).join(' ')}
          {...props}
        />
        {hasValue && onClear ? (
          <Pressable accessibilityRole="button" accessibilityLabel={clearLabel} onPress={onClear} className="px-1 py-1">
            <Text variant="caption" className="font-semibold text-[#71717a]">×</Text>
          </Pressable>
        ) : null}
      </View>
      {trailing ? <View>{trailing}</View> : null}
    </View>
  );
}
