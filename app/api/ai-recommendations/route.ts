import { NextRequest, NextResponse } from 'next/server';
import { getClaudeRecommendations } from '@/lib/claude';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { recipient, occasion, budget, interests, age, relationship, locale } = body;

    const recommendations = await getClaudeRecommendations(
      {
        recipient,
        occasion,
        budget,
        interests,
        age,
        relationship,
      },
      locale as 'en' | 'es'
    );

    return NextResponse.json({ recommendations });
  } catch (error: any) {
    console.error('Error getting AI recommendations:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to get recommendations' },
      { status: 500 }
    );
  }
}
