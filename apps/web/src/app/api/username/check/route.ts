import { NextResponse } from 'next/server';
import { withServerContext } from '@/lib/db';
import { checkUsernameAvailability } from '@/features/auth/claim';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get('username') ?? '';

  try {
    const result = await withServerContext((client) => checkUsernameAvailability(client, username));
    return NextResponse.json(result, { status: result.available ? 200 : 200 });
  } catch {
    return NextResponse.json(
      { available: false, reason: 'Could not check availability right now' },
      { status: 500 },
    );
  }
}
