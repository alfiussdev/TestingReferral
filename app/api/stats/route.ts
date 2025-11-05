import { NextResponse } from 'next/server';
import { ClickModel, ProductModel, CategoryModel } from '@/lib/models';
import { requireAuth } from '@/lib/auth';

export async function GET() {
  try {
    await requireAuth();

    const stats = ClickModel.getStats();
    const totalProducts = ProductModel.getAll().length;
    const totalCategories = CategoryModel.getAll().length;

    return NextResponse.json({
      stats: {
        ...stats,
        totalProducts,
        totalCategories,
      },
    });
  } catch (error: any) {
    console.error('Error fetching stats:', error);
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    );
  }
}
