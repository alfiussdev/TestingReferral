import { getTranslations } from 'next-intl/server';
import GiftFinderForm from '@/components/GiftFinderForm';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta.giftFinder' });

  return {
    title: t('title'),
    description: t('description'),
  };
}

export default async function GiftFinderPage({
  params,
}: {
  params: Promise<{ locale: 'en' | 'es' }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'giftFinder' });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">{t('title')}</h1>
          <p className="text-xl text-gray-600">{t('subtitle')}</p>
        </div>

        <GiftFinderForm locale={locale} />
      </div>
    </div>
  );
}
