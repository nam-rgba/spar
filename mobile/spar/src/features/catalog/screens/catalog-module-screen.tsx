import { useTranslation } from 'react-i18next';
import { Text } from 'react-native';

import { AppScreen } from '@/components/ui/app-screen';
import { BrandHeader } from '@/components/ui/brand-header';
import { EmptyState } from '@/components/ui/empty-state';
import { catalogModules, type CatalogModuleId } from '@/features/catalog/data/modules';

type CatalogModuleScreenProps = {
  moduleId: CatalogModuleId;
};

export function CatalogModuleScreen({ moduleId }: CatalogModuleScreenProps) {
  const { t } = useTranslation();
  const module = catalogModules[moduleId];

  return (
    <AppScreen>
      <BrandHeader />
      <Text className="text-3xl font-bold tracking-tight text-ink">{t(module.titleKey)}</Text>
      <Text className="-mt-4 text-sm leading-6 text-muted">{t(module.descriptionKey)}</Text>
      <EmptyState title={t('empty.title')} description={t('empty.description')} />
    </AppScreen>
  );
}
