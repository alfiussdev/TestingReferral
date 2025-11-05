import Image from 'next/image';
import Link from 'next/link';
import { ProductWithCategories } from '@/lib/models';

interface ProductCardProps {
  product: ProductWithCategories;
  locale: 'en' | 'es';
}

export default function ProductCard({ product, locale }: ProductCardProps) {
  const title = locale === 'en' ? product.title_en : product.title_es;
  const description = locale === 'en' ? product.description_en : product.description_es;

  return (
    <Link href={`/${locale}/product/${product.id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
        <div className="relative h-48 w-full">
          <Image
            src={product.image_url}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <div className="p-4 flex-grow flex flex-col">
          <h3 className="text-lg font-semibold mb-2 line-clamp-2">{title}</h3>
          <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow">
            {description}
          </p>
          {product.price && (
            <p className="text-xl font-bold text-blue-600">
              ${product.price.toFixed(2)} {product.currency}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
