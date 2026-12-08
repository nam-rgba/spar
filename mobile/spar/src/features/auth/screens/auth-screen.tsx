import { Link } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Pressable, Text, View } from 'react-native';

import { AppScreen } from '@/components/ui/app-screen';
import { BrandHeader } from '@/components/ui/brand-header';
import { EmptyState } from '@/components/ui/empty-state';

type AuthScreenProps = {
  mode: 'login' | 'register';
};

export function AuthScreen({ mode }: AuthScreenProps) {
  const { t } = useTranslation();
  const isLogin = mode === 'login';

  return (
    <AppScreen>
      <BrandHeader />
      <View className="gap-2">
        <Text className="text-3xl font-bold tracking-tight text-ink">
          {t(isLogin ? 'auth.loginTitle' : 'auth.registerTitle')}
        </Text>
        <Text className="text-sm leading-6 text-muted">
          {t(isLogin ? 'auth.loginDescription' : 'auth.registerDescription')}
        </Text>
      </View>
      <EmptyState title={t('app.welcome')} description={t('app.intro')} />
      <Link href={isLogin ? '/(auth)/register' : '/(auth)/login'} asChild>
        <Pressable className="items-center rounded-2xl bg-brand px-5 py-4 active:bg-brand-strong">
          <Text className="font-semibold text-white">
            {t(isLogin ? 'auth.goToRegister' : 'auth.goToLogin')}
          </Text>
        </Pressable>
      </Link>
    </AppScreen>
  );
}
