import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { Button } from '../atoms/Button';
import { Text } from '../atoms/Text';

export interface ErrorModalProps {
  visible: boolean;
  title?: string;
  message: string;
  onClose: () => void;
  actions?: ReactNode;
}

export function ErrorModal({
  visible,
  title = 'Erro ao processar requisicao',
  message,
  onClose,
  actions,
}: ErrorModalProps) {
  if (!visible) return null;

  return (
    <View className="absolute inset-0 z-50 items-center justify-center bg-black/40 px-4">
      <View className="w-full max-w-[380px] overflow-hidden rounded-2xl border border-red-200 bg-white">
        <View className="flex-row items-center justify-between border-b border-red-200 bg-red-50 px-5 py-4">
          <View className="flex-1 pr-2">
            <Text variant="caption" className="font-semibold text-red-700">{title}</Text>
          </View>
          <Pressable onPress={onClose} className="rounded-full px-2 py-1 active:opacity-70">
            <Text variant="caption" className="font-semibold text-red-500">X</Text>
          </Pressable>
        </View>

        <View className="px-5 py-5">
          <Text variant="caption" className="leading-5">{message}</Text>
        </View>

        <View className="flex-row justify-end gap-2 border-t border-[#f4f4f5] bg-[#fafafa] px-5 py-3">
          <Button label="Entendi" size="sm" onPress={onClose} />
          {actions}
        </View>
      </View>
    </View>
  );
}
