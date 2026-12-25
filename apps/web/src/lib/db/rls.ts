import type { BlockRow, EventRow, LeadRow, MessageRow, PageRow, ProfileRow } from './types';

export interface AccessActor {
  userId: string | null;
  serverRole?: boolean;
}

/**
 * Evaluates whether an actor can read a profile row under Section 3 RLS rules.
 */
export function canReadProfile(
  actor: AccessActor,
  profile: Pick<ProfileRow, 'user_id'>,
  hasPublishedPage: boolean,
): boolean {
  if (actor.serverRole) return true;
  if (actor.userId && actor.userId === profile.user_id) return true;
  return hasPublishedPage;
}

/**
 * Evaluates whether an actor can write (insert/update/delete) a profile row.
 */
export function canWriteProfile(actor: AccessActor, profile: Pick<ProfileRow, 'user_id'>): boolean {
  if (actor.serverRole) return true;
  return actor.userId !== null && actor.userId === profile.user_id;
}

/**
 * Evaluates whether an actor can read a page row.
 */
export function canReadPage(
  actor: AccessActor,
  page: Pick<PageRow, 'profile_id' | 'published'>,
): boolean {
  if (actor.serverRole) return true;
  if (actor.userId && actor.userId === page.profile_id) return true;
  return page.published;
}

/**
 * Evaluates whether an actor can write a page row.
 */
export function canWritePage(actor: AccessActor, page: Pick<PageRow, 'profile_id'>): boolean {
  if (actor.serverRole) return true;
  return actor.userId !== null && actor.userId === page.profile_id;
}

/**
 * Evaluates whether an actor can read a block row.
 */
export function canReadBlock(
  actor: AccessActor,
  block: Pick<BlockRow, 'visible'>,
  page: Pick<PageRow, 'profile_id' | 'published'>,
): boolean {
  if (actor.serverRole) return true;
  if (actor.userId && actor.userId === page.profile_id) return true;
  return block.visible && page.published;
}

/**
 * Evaluates whether an actor can write a block row.
 */
export function canWriteBlock(actor: AccessActor, page: Pick<PageRow, 'profile_id'>): boolean {
  if (actor.serverRole) return true;
  return actor.userId !== null && actor.userId === page.profile_id;
}

/**
 * Evaluates whether an actor can read an analytics event row.
 */
export function canReadEvent(
  actor: AccessActor,
  _event: Pick<EventRow, 'page_id'>,
  page: Pick<PageRow, 'profile_id'>,
): boolean {
  if (actor.serverRole) return true;
  return actor.userId !== null && actor.userId === page.profile_id;
}

/**
 * Evaluates whether an actor can insert an event, message, or lead row (server routes only).
 */
export function canInsertServerOnlyRow(actor: AccessActor): boolean {
  return Boolean(actor.serverRole);
}

/**
 * Evaluates whether an actor can read, update, or delete an inbox message row.
 */
export function canManageMessage(
  actor: AccessActor,
  _message: Pick<MessageRow, 'page_id'>,
  page: Pick<PageRow, 'profile_id'>,
): boolean {
  if (actor.serverRole) return true;
  return actor.userId !== null && actor.userId === page.profile_id;
}

/**
 * Evaluates whether an actor can read a lead row.
 */
export function canReadLead(
  actor: AccessActor,
  _lead: Pick<LeadRow, 'block_id'>,
  page: Pick<PageRow, 'profile_id'>,
): boolean {
  if (actor.serverRole) return true;
  return actor.userId !== null && actor.userId === page.profile_id;
}
