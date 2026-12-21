import React from "react";
import { View, Text } from "react-native";
import * as Progress from "react-native-progress";
import theme from "../theme/colors";

export default function ProgressBar({ progress }) {
  const percent = Math.round(progress * 100);

  return (
    <View className="mb-6">
      <Progress.Bar
        progress={progress}
        width={null}
        height={6}
        borderWidth={0}
        borderRadius={3}
        color={theme.gold}
        unfilledColor={theme.line}
      />
      <Text className="mt-2 text-xs font-bold text-gray-500">
        {percent}% selesai
      </Text>
    </View>
  );
}
