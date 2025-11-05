import { getTranslations } from 'next-intl/server';
import { CategoryModel } from '@/lib/models';
import CategoryCard from '@/components/CategoryCard';

export default async function CategoriesPage({
  params,
}: {
  params: Promise<{ locale: 'en' | 'es' }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'common' });
  const categories = CategoryModel.getAll();

  const topLevel = categories.filter(cat => !cat.parent_id);
  const getChildren = (parentId: string) =>
    categories.filter(cat => cat.parent_id === parentId);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">{t('categories')}</h1>

      <div className="space-y-8">
        {topLevel.map((category) => {
          const children = getChildren(category.id);
          return (
            <div key={category.id} className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold mb-4">
                {locale === 'en' ? category.name_en : category.name_es}
              </h2>
              {category.description && (
                <p className="text-gray-600 mb-4">{category.description}</p>
              )}
              {children.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {children.map((child) => (
                    <CategoryCard key={child.id} category={child} locale={locale} />
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {topLevel.length === 0 && (
          <p className="text-center text-gray-600 py-12">
            {locale === 'en' ? 'No categories yet.' : 'Aún no hay categorías.'}
          </p>
        )}
      </div>
    </div>
  );
}
