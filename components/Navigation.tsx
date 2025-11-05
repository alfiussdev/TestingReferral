'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();

  const switchLocale = locale === 'en' ? 'es' : 'en';
  const currentPath = pathname.replace(`/${locale}`, '');

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link href={`/${locale}`} className="text-2xl font-bold text-blue-600">
              🎁 GiftHub
            </Link>
            <div className="hidden md:flex space-x-6">
              <Link
                href={`/${locale}`}
                className="text-gray-700 hover:text-blue-600 transition"
              >
                {t('home')}
              </Link>
              <Link
                href={`/${locale}/gift-finder`}
                className="text-gray-700 hover:text-blue-600 transition"
              >
                {t('giftFinder')}
              </Link>
              <Link
                href={`/${locale}/categories`}
                className="text-gray-700 hover:text-blue-600 transition"
              >
                {t('categories')}
              </Link>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Link
              href={`/${switchLocale}${currentPath}`}
              className="px-3 py-1 rounded border border-gray-300 hover:bg-gray-100 transition text-sm"
            >
              {switchLocale.toUpperCase()}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
