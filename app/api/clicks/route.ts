import { NextRequest, NextResponse } from 'next/server';
import { ClickModel } from '@/lib/models';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { productId } = body;

    if (!productId) {
      return NextResponse.json(
        { error: 'Product ID is required' },
        { status: 400 }
      );
    }

    // Get user information
    const userAgent = request.headers.get('user-agent') || null;
    const ip = request.headers.get('x-forwarded-for') ||
               request.headers.get('x-real-ip') ||
               null;

    // Create click record
    const click = ClickModel.create({
      product_id: productId,
      user_agent: userAgent,
      ip_address: ip,
      country: null, // Could be enhanced with IP geolocation
    });

    return NextResponse.json({ success: true, click });
  } catch (error) {
    console.error('Error tracking click:', error);
    return NextResponse.json(
      { error: 'Failed to track click' },
      { status: 500 }
    );
  }
}
