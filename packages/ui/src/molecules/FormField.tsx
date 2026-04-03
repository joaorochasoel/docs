import { View, type TextInputProps } from 'react-native';

import { Input } from '../atoms/Input';
import { Text } from '../atoms/Text';

export interface FormFieldProps extends TextInputProps {
  label: string;
  error?: string;
  helperText?: string;
}

export function FormField({ label, error, helperText, ...props }: FormFieldProps) {
  return (
    <View className="w-full gap-1.5">
      <Input label={label} hasError={Boolean(error)} {...props} />
      {error ? <Text variant="caption" className="text-[#ef4444]">{error}</Text> : null}
      {!error && helperText ? <Text variant="micro">{helperText}</Text> : null}
    </View>
  );
}
