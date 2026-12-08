import { Text, View } from 'react-native';

type EmptyStateProps = {
  title: string;
  description: string;
};

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <View className="items-center rounded-3xl border border-dashed border-line bg-white/70 px-6 py-10">
      <View className="mb-4 h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft">
        <Text className="text-xl text-brand">S</Text>
      </View>
      <Text className="text-base font-semibold text-ink">{title}</Text>
      <Text className="mt-2 text-center text-sm leading-6 text-muted">{description}</Text>
    </View>
  );
}
