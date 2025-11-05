import { NextRequest, NextResponse } from 'next/server';
import { SettingsModel } from '@/lib/models';
import { requireAuth } from '@/lib/auth';

export async function GET() {
  try {
    await requireAuth();
    const settings = SettingsModel.get();
    // Don't expose the API key in the response
    return NextResponse.json({
      settings: {
        ...settings,
        claude_api_key: settings?.claude_api_key ? '***' : null,
      },
    });
  } catch (error: any) {
    console.error('Error fetching settings:', error);
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json(
      { error: 'Failed to fetch settings' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    await requireAuth();

    const body = await request.json();
    const { claude_api_key } = body;

    if (claude_api_key) {
      SettingsModel.updateClaudeApiKey(claude_api_key);
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Error updating settings:', error);
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json(
      { error: 'Failed to update settings' },
      { status: 500 }
    );
  }
}
