import { NextRequest, NextResponse } from 'next/server';
import { generateMetaDescription } from '@/lib/openai';

export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    const { content } = await request.json();

    if (!content) {
      return NextResponse.json({ error: 'Please provide page content' }, { status: 400 });
    }

    if (content.length > 5000) {
      return NextResponse.json({ error: 'Content too long. Max 5,000 characters.' }, { status: 400 });
    }

    const metaDescription = await generateMetaDescription(content);
    return NextResponse.json({ metaDescription });
  } catch (error) {
    console.error('Generate error:', error);
    return NextResponse.json({ error: 'Failed to generate meta description. Please try again.' }, { status: 500 });
  }
}
