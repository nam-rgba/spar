import { Link } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Pressable, Text, View } from 'react-native';

import { AppScreen } from '@/components/ui/app-screen';
import { BrandHeader } from '@/components/ui/brand-header';
import { FeatureLinkCard } from '@/components/ui/feature-link-card';
import { catalogModules } from '@/features/catalog/data/modules';

export function DashboardScreen() {
  const { t } = useTranslation();
  const shortcuts = [catalogModules.dishes, catalogModules.dishCategories, catalogModules.tables];

  return (
    <AppScreen>
      <BrandHeader />

      <View className="gap-2">
        <Text className="text-sm font-medium text-brand">{t('app.tagline')}</Text>
        <Text className="text-3xl font-bold tracking-tight text-ink">{t('app.welcome')}</Text>
        <Text className="text-sm leading-6 text-muted">{t('dashboard.subtitle')}</Text>
      </View>

      <Link href="/(app)/stores/select" asChild>
        <Pressable className="rounded-3xl bg-brand p-5 active:bg-brand-strong">
          <View className="flex-row items-center justify-between">
            <Text className="text-xs font-semibold uppercase tracking-widest text-white/70">
              {t('navigation.store')}
            </Text>
            <Text className="text-xl text-white">›</Text>
          </View>
          <Text className="mt-3 text-xl font-bold text-white">{t('dashboard.setupTitle')}</Text>
          <Text className="mt-2 text-sm leading-6 text-white/80">
            {t('dashboard.setupDescription')}
          </Text>
        </Pressable>
      </Link>

      <View className="gap-3">
        <View className="flex-row items-center justify-between">
          <Text className="text-lg font-bold text-ink">{t('dashboard.quickAccess')}</Text>
          <Link href="/(app)/(tabs)/modules" asChild>
            <Pressable accessibilityRole="button">
              <Text className="text-sm font-semibold text-brand">{t('modules.title')}</Text>
            </Pressable>
          </Link>
        </View>
        <View className="flex-row flex-wrap gap-3">
          {shortcuts.map((module) => (
            <FeatureLinkCard
              key={module.href}
              href={module.href}
              title={t(module.titleKey)}
              description={t(module.descriptionKey)}
            />
          ))}
        </View>
      </View>
    </AppScreen>
  );
}
