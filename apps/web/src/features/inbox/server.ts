import { withUserContext, type MessageRow } from '@/lib/db';

export interface InboxMessage {
  id: string;
  pageId: string;
  name: string;
  email: string;
  body: string;
  read: boolean;
  createdAt: string;
}

/**
 * Loads all contact form messages for the authenticated user's pages, newest first.
 */
export async function listInboxMessages(userId: string): Promise<InboxMessage[]> {
  return withUserContext(userId, async (client) => {
    const res = await client.query<MessageRow>(
      `SELECT m.id, m.page_id, m.name, m.email, m.body, m.read, m.created_at
       FROM messages m
       JOIN pages p ON p.id = m.page_id
       WHERE p.profile_id = $1
       ORDER BY m.created_at DESC`,
      [userId],
    );

    return res.rows.map((row) => ({
      id: row.id,
      pageId: row.page_id,
      name: row.name,
      email: row.email,
      body: row.body,
      read: row.read,
      createdAt: String(row.created_at),
    }));
  });
}
