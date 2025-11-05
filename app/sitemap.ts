import { MetadataRoute } from 'next';
import { ProductModel, CategoryModel } from '@/lib/models';
import { locales } from '@/i18n';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://yourdomain.com';

  const products = ProductModel.getAll();
  const categories = CategoryModel.getAll();

  const staticPages = [
    '',
    '/gift-finder',
    '/categories',
  ];

  const routes: MetadataRoute.Sitemap = [];

  // Add static pages for each locale
  locales.forEach((locale) => {
    staticPages.forEach((page) => {
      routes.push({
        url: `${baseUrl}/${locale}${page}`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: page === '' ? 1 : 0.8,
      });
    });

    // Add product pages
    products.forEach((product) => {
      routes.push({
        url: `${baseUrl}/${locale}/product/${product.id}`,
        lastModified: new Date(product.updated_at),
        changeFrequency: 'weekly',
        priority: 0.6,
      });
    });
  });

  return routes;
}
