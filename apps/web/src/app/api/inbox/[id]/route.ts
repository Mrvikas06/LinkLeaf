import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getSessionFromCookies } from '@/lib/auth/session';
import { withUserContext } from '@/lib/db';

const patchSchema = z.object({
  read: z.boolean(),
});

/**
 * PATCH /api/inbox/[id]: Updates read status for a message owned by the authenticated creator.
 */
export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }

  const { id } = await context.params;
  if (!z.string().uuid().safeParse(id).success) {
    return NextResponse.json({ error: 'Invalid message ID' }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
  }

  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid read state' }, { status: 400 });
  }

  const updated = await withUserContext(session.userId, async (client) => {
    const res = await client.query<{ id: string }>(
      'UPDATE messages SET read = $2 WHERE id = $1 RETURNING id',
      [id, parsed.data.read],
    );
    return Boolean(res.rows[0]);
  });

  if (!updated) {
    return NextResponse.json({ error: 'Message not found' }, { status: 404 });
  }

  return NextResponse.json({ ok: true, read: parsed.data.read });
}

/**
 * DELETE /api/inbox/[id]: Permanently deletes a message owned by the authenticated creator.
 */
export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }

  const { id } = await context.params;
  if (!z.string().uuid().safeParse(id).success) {
    return NextResponse.json({ error: 'Invalid message ID' }, { status: 400 });
  }

  const deleted = await withUserContext(session.userId, async (client) => {
    const res = await client.query<{ id: string }>(
      'DELETE FROM messages WHERE id = $1 RETURNING id',
      [id],
    );
    return Boolean(res.rows[0]);
  });

  if (!deleted) {
    return NextResponse.json({ error: 'Message not found' }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
