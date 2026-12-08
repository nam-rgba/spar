import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

import { AppScreen } from '@/components/ui/app-screen';
import { BrandHeader } from '@/components/ui/brand-header';
import { FeatureLinkCard } from '@/components/ui/feature-link-card';
import { catalogModules } from '@/features/catalog/data/modules';

export function FeatureDirectoryScreen() {
  const { t } = useTranslation();
  const modules = Object.values(catalogModules);

  return (
    <AppScreen>
      <BrandHeader />
      <View className="gap-1">
        <Text className="text-3xl font-bold tracking-tight text-ink">{t('modules.title')}</Text>
        <Text className="text-sm leading-6 text-muted">{t('modules.subtitle')}</Text>
      </View>
      <View className="flex-row flex-wrap gap-3">
        {modules.map((module) => (
          <FeatureLinkCard
            key={module.href}
            href={module.href}
            title={t(module.titleKey)}
            description={t(module.descriptionKey)}
          />
        ))}
      </View>
    </AppScreen>
  );
}
