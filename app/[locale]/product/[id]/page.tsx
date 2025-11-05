import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import Link from 'next/link';
import { ProductModel } from '@/lib/models';
import AffiliateButton from '@/components/AffiliateButton';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: 'en' | 'es'; id: string }>;
}) {
  const { locale, id } = await params;
  const product = ProductModel.getById(id);

  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }

  const title = locale === 'en' ? product.title_en : product.title_es;
  const description = locale === 'en' ? product.description_en : product.description_es;

  return {
    title: `${title} - Gift Recommendations`,
    description: description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ locale: 'en' | 'es'; id: string }>;
}) {
  const { locale, id } = await params;
  const product = ProductModel.getById(id);
  const t = await getTranslations({ locale, namespace: 'product' });

  if (!product) {
    notFound();
  }

  const title = locale === 'en' ? product.title_en : product.title_es;
  const description = locale === 'en' ? product.description_en : product.description_es;

  // Get related products from same categories
  const relatedProducts = product.categories.length > 0
    ? ProductModel.getByCategory(product.categories[0].id)
        .filter(p => p.id !== product.id)
        .slice(0, 4)
    : [];

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        href={`/${locale}`}
        className="text-blue-600 hover:underline mb-4 inline-block"
      >
        ← {t('backToHome')}
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Product Image */}
        <div className="relative h-96 md:h-[500px] rounded-lg overflow-hidden">
          <Image
            src={product.image_url}
            alt={title}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Product Details */}
        <div className="flex flex-col justify-center">
          <h1 className="text-4xl font-bold mb-4">{title}</h1>

          {product.categories.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {product.categories.map((cat) => {
                const catName = locale === 'en' ? cat.name_en : cat.name_es;
                return (
                  <Link
                    key={cat.id}
                    href={`/${locale}?category=${cat.id}`}
                    className="px-3 py-1 bg-gray-200 rounded-full text-sm hover:bg-gray-300 transition"
                  >
                    {catName}
                  </Link>
                );
              })}
            </div>
          )}

          {product.price && (
            <p className="text-3xl font-bold text-blue-600 mb-6">
              ${product.price.toFixed(2)} {product.currency}
            </p>
          )}

          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-2">{t('description')}</h2>
            <p className="text-gray-700 whitespace-pre-wrap">{description}</p>
          </div>

          <AffiliateButton
            productId={product.id}
            affiliateLink={product.affiliate_link}
            locale={locale}
          />
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div>
          <h2 className="text-3xl font-bold mb-6">{t('relatedProducts')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProduct) => {
              const relatedTitle = locale === 'en' ? relatedProduct.title_en : relatedProduct.title_es;
              return (
                <Link
                  key={relatedProduct.id}
                  href={`/${locale}/product/${relatedProduct.id}`}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition"
                >
                  <div className="relative h-48">
                    <Image
                      src={relatedProduct.image_url}
                      alt={relatedTitle}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold line-clamp-2">{relatedTitle}</h3>
                    {relatedProduct.price && (
                      <p className="text-blue-600 font-bold mt-2">
                        ${relatedProduct.price.toFixed(2)}
                      </p>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
