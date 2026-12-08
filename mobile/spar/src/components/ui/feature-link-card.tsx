import { Link, type Href } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

type FeatureLinkCardProps = {
  href: Href;
  title: string;
  description: string;
};

export function FeatureLinkCard({ href, title, description }: FeatureLinkCardProps) {
  return (
    <Link href={href} asChild>
      <Pressable className="min-h-32 flex-1 rounded-3xl border border-line bg-surface p-4 active:bg-brand-soft">
        <View className="mb-5 h-10 w-10 items-center justify-center rounded-2xl bg-brand-soft">
          <Text className="text-base font-bold text-brand">{title.slice(0, 1)}</Text>
        </View>
        <Text className="text-sm font-semibold text-ink">{title}</Text>
        <Text className="mt-1 text-xs leading-5 text-muted">{description}</Text>
      </Pressable>
    </Link>
  );
}
