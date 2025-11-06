import { NextResponse } from 'next/server';
import { generatePost } from '@/lib/agent';
import type { AgentInput } from '@/types/agent';

type GenerateRequest = AgentInput & { seed?: number };

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<GenerateRequest>;
    if (!body.persona || !body.topic || !body.audience) {
      return NextResponse.json({ error: 'Missing agent parameters' }, { status: 400 });
    }

    const payload: AgentInput = {
      persona: {
        name: body.persona.name || 'PulsePilot',
        tone: body.persona.tone || 'bold analytical',
        hooks: body.persona.hooks || ['data-backed move'],
        hashtags: body.persona.hashtags || ['growth', 'marketing'],
        goals: body.persona.goals || ['lead velocity'],
        cadence: body.persona.cadence || 'weekly',
      },
      topic: body.topic,
      audience: body.audience,
      callToAction: body.callToAction || '',
      format: body.format || 'short',
      platforms: body.platforms || ['twitter'],
      includeEmojis: body.includeEmojis ?? true,
    };

    const result = await generatePost(payload);

    return NextResponse.json({ result });
  } catch (error) {
    console.error('Agent generation error', error);
    return NextResponse.json({ error: 'Failed to generate post' }, { status: 500 });
  }
}
