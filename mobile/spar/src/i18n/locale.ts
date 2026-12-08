export type AppLanguage = 'vi' | 'en';

export function resolveLanguage(languageTag: string | undefined): AppLanguage {
  return languageTag?.toLowerCase().startsWith('en') ? 'en' : 'vi';
}
