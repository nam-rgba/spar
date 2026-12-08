import { Link } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Pressable, Text } from 'react-native';

import { AppScreen } from '@/components/ui/app-screen';
import { BrandHeader } from '@/components/ui/brand-header';
import { EmptyState } from '@/components/ui/empty-state';

export function ProfileScreen() {
  const { t } = useTranslation();

  return (
    <AppScreen>
      <BrandHeader />
      <Text className="text-3xl font-bold tracking-tight text-ink">{t('profile.title')}</Text>
      <Text className="-mt-4 text-sm leading-6 text-muted">{t('profile.description')}</Text>
      <EmptyState title={t('profile.accountPlaceholder')} description={t('empty.description')} />
      <Link href="/(auth)/login" asChild>
        <Pressable className="items-center rounded-2xl border border-line bg-surface px-5 py-4 active:bg-brand-soft">
          <Text className="font-semibold text-brand">{t('auth.loginTitle')}</Text>
        </Pressable>
      </Link>
    </AppScreen>
  );
}
