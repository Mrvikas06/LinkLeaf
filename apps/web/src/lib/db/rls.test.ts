import { describe, expect, it } from 'vitest';
import {
  canInsertServerOnlyRow,
  canManageMessage,
  canReadBlock,
  canReadEvent,
  canReadLead,
  canReadPage,
  canReadProfile,
  canWriteBlock,
  canWritePage,
  canWriteProfile,
  type AccessActor,
} from './rls';

const ADA_ID = '11111111-1111-4111-8111-111111111111';
const MARCUS_ID = '22222222-2222-4222-8222-222222222222';

const adaActor: AccessActor = { userId: ADA_ID };
const marcusActor: AccessActor = { userId: MARCUS_ID };
const anonActor: AccessActor = { userId: null };
const serverActor: AccessActor = { userId: null, serverRole: true };

const adaPublishedPage = { profile_id: ADA_ID, published: true };
const marcusDraftPage = { profile_id: MARCUS_ID, published: false };

describe('cross-user RLS isolation', () => {
  it('prevents one user from modifying another users profile, page, or blocks', () => {
    expect(canWriteProfile(adaActor, { user_id: ADA_ID })).toBe(true);
    expect(canWriteProfile(marcusActor, { user_id: ADA_ID })).toBe(false);
    expect(canWriteProfile(anonActor, { user_id: ADA_ID })).toBe(false);

    expect(canWritePage(adaActor, adaPublishedPage)).toBe(true);
    expect(canWritePage(marcusActor, adaPublishedPage)).toBe(false);

    expect(canWriteBlock(adaActor, adaPublishedPage)).toBe(true);
    expect(canWriteBlock(marcusActor, adaPublishedPage)).toBe(false);
  });

  it('allows public reads only for published pages and visible blocks', () => {
    expect(canReadProfile(anonActor, { user_id: ADA_ID }, true)).toBe(true);
    expect(canReadProfile(anonActor, { user_id: MARCUS_ID }, false)).toBe(false);

    expect(canReadPage(anonActor, adaPublishedPage)).toBe(true);
    expect(canReadPage(anonActor, marcusDraftPage)).toBe(false);
    expect(canReadPage(adaActor, marcusDraftPage)).toBe(false);
    expect(canReadPage(marcusActor, marcusDraftPage)).toBe(true);

    expect(canReadBlock(anonActor, { visible: true }, adaPublishedPage)).toBe(true);
    expect(canReadBlock(anonActor, { visible: false }, adaPublishedPage)).toBe(false);
    expect(canReadBlock(adaActor, { visible: true }, marcusDraftPage)).toBe(false);
    expect(canReadBlock(marcusActor, { visible: true }, marcusDraftPage)).toBe(true);
  });

  it('restricts events, messages, and leads reads to owner and inserts to server', () => {
    expect(canReadEvent(adaActor, { page_id: 'p1' }, adaPublishedPage)).toBe(true);
    expect(canReadEvent(marcusActor, { page_id: 'p1' }, adaPublishedPage)).toBe(false);
    expect(canReadEvent(anonActor, { page_id: 'p1' }, adaPublishedPage)).toBe(false);

    expect(canManageMessage(adaActor, { page_id: 'p1' }, adaPublishedPage)).toBe(true);
    expect(canManageMessage(marcusActor, { page_id: 'p1' }, adaPublishedPage)).toBe(false);
    expect(canManageMessage(anonActor, { page_id: 'p1' }, adaPublishedPage)).toBe(false);

    expect(canReadLead(adaActor, { block_id: 'b1' }, adaPublishedPage)).toBe(true);
    expect(canReadLead(marcusActor, { block_id: 'b1' }, adaPublishedPage)).toBe(false);

    expect(canInsertServerOnlyRow(anonActor)).toBe(false);
    expect(canInsertServerOnlyRow(adaActor)).toBe(false);
    expect(canInsertServerOnlyRow(serverActor)).toBe(true);
  });
});
