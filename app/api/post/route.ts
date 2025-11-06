import { NextResponse } from 'next/server';
import { dispatchToPlatform } from '@/lib/platforms';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { platform, content, credentials, mediaUrls } = body ?? {};

    if (!platform || !content || !credentials) {
      return NextResponse.json({ error: 'Missing platform payload' }, { status: 400 });
    }

    const result = await dispatchToPlatform({
      platform,
      content,
      credentials,
      mediaUrls,
    });

    if (!result.success) {
      return NextResponse.json(result, { status: 400 });
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error('Post dispatch error', error);
    return NextResponse.json({ error: 'Unable to dispatch post' }, { status: 500 });
  }
}
