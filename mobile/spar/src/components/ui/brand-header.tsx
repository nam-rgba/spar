import { Image, Pressable, Text, View } from 'react-native';
import { Link } from 'expo-router';

import { useTranslation } from 'react-i18next';

export function BrandHeader() {
  const { t } = useTranslation();

  return (
    <View className="flex-row items-center justify-between">
      <View className="flex-row items-center gap-3">
        <Image
          source={require('@/assets/images/spar-logo.png')}
          resizeMode="contain"
          accessibilityLabel="Spar"
          className="h-12 w-8"
        />
        <View>
          <Text className="text-xl font-bold tracking-tight text-ink">Spar</Text>
          <Text className="text-xs text-muted">{t('app.tagline')}</Text>
        </View>
      </View>

      <Link href="/(app)/profile" asChild>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('navigation.profile')}
          className="h-11 w-11 items-center justify-center rounded-full border border-line bg-surface active:bg-brand-soft">
          <Text className="text-sm font-bold text-brand">SP</Text>
        </Pressable>
      </Link>
    </View>
  );
}
