import React from "react";
import { Modal, View, Text, Pressable } from "react-native";

export default function ConfirmationModal({
  title,
  message,
  confirmLabel = "Ya",
  onPressConfirm,
  onPressCancel,
  ...modalProps
}) {
  return (
    <Modal
      transparent
      animationType="fade"
      onRequestClose={onPressCancel}
      {...modalProps}
    >
      <View className="flex-1 items-center justify-center bg-black/50 px-6">
        <View className="w-full rounded-2xl bg-white p-6">
          <Text className="mb-2 text-xl font-extrabold text-slate-900">
            {title}
          </Text>
          <Text className="mb-6 text-sm text-gray-500">{message}</Text>
          <View className="flex-row items-center justify-end gap-3">
            <Pressable className="px-4 py-3" onPress={onPressCancel}>
              <Text className="font-bold text-gray-500">Batal</Text>
            </Pressable>
            <Pressable className="bg-red-600 px-5 py-3" onPress={onPressConfirm}>
              <Text className="font-bold text-white">{confirmLabel}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}
