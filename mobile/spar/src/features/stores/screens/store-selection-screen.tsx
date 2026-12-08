import { useTranslation } from 'react-i18next';
import { Text } from 'react-native';

import { AppScreen } from '@/components/ui/app-screen';
import { BrandHeader } from '@/components/ui/brand-header';
import { EmptyState } from '@/components/ui/empty-state';

export function StoreSelectionScreen() {
  const { t } = useTranslation();

  return (
    <AppScreen>
      <BrandHeader />
      <Text className="text-3xl font-bold tracking-tight text-ink">{t('stores.title')}</Text>
      <Text className="-mt-4 text-sm leading-6 text-muted">{t('stores.description')}</Text>
      <EmptyState title={t('stores.placeholder')} description={t('empty.description')} />
    </AppScreen>
  );
}
