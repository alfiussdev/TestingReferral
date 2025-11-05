import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { ProductModel, CategoryModel } from '@/lib/models';
import ProductCard from '@/components/ProductCard';
import CategoryCard from '@/components/CategoryCard';
import SearchBar from '@/components/SearchBar';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta.home' });

  return {
    title: t('title'),
    description: t('description'),
  };
}

export default async function HomePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: 'en' | 'es' }>;
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const { locale } = await params;
  const { q, category } = await searchParams;
  const t = await getTranslations({ locale, namespace: 'home' });

  let products = [];
  if (q) {
    products = ProductModel.search(q, locale);
  } else if (category) {
    products = ProductModel.getByCategory(category);
  } else {
    products = ProductModel.getAll();
  }

  const categories = CategoryModel.getChildren(null); // Top-level categories

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4 text-gray-900">{t('title')}</h1>
        <p className="text-xl text-gray-600 mb-8">{t('subtitle')}</p>
        <SearchBar />
      </div>

      {/* Popular Categories */}
      {!q && !category && categories.length > 0 && (
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-6">{t('popularCategories')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {categories.slice(0, 8).map((cat) => (
              <CategoryCard key={cat.id} category={cat} locale={locale} />
            ))}
          </div>
        </div>
      )}

      {/* Products Grid */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold mb-6">
          {q ? `Search results for "${q}"` : t('featured')}
        </h2>
        {products.length === 0 ? (
          <p className="text-center text-gray-600 py-12">
            No products found. {locale === 'en' ? 'Try a different search or category.' : 'Intenta con una búsqueda o categoría diferente.'}
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} locale={locale} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
