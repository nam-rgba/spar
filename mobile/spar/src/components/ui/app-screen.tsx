import type { PropsWithChildren } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type AppScreenProps = PropsWithChildren<{
  contentClassName?: string;
}>;

export function AppScreen({ children, contentClassName = '' }: AppScreenProps) {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-canvas" style={{ paddingTop: insets.top }}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 36 }}>
        <View className={`gap-6 ${contentClassName}`}>{children}</View>
      </ScrollView>
    </View>
  );
}
