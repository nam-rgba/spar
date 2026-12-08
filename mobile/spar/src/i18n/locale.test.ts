import { resolveLanguage } from '@/i18n/locale';

describe('resolveLanguage', () => {
  it('uses English for English locale tags', () => {
    expect(resolveLanguage('en-US')).toBe('en');
  });

  it('falls back to Vietnamese for unsupported and missing locale tags', () => {
    expect(resolveLanguage('ja-JP')).toBe('vi');
    expect(resolveLanguage(undefined)).toBe('vi');
  });
});
