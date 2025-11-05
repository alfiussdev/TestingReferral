import Link from 'next/link';
import { Category } from '@/lib/models';

interface CategoryCardProps {
  category: Category;
  locale: 'en' | 'es';
}

export default function CategoryCard({ category, locale }: CategoryCardProps) {
  const name = locale === 'en' ? category.name_en : category.name_es;

  return (
    <Link href={`/${locale}?category=${category.id}`}>
      <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
        <h3 className="text-xl font-semibold text-white text-center">{name}</h3>
      </div>
    </Link>
  );
}
