import { describe, expect, it } from 'vitest';
import { assertSafePublicUrl, isBlockedHostname, isPrivateIp } from './ssrf';

describe('isPrivateIp', () => {
  it('blocks loopback, RFC1918, metadata, and IPv6 private ranges', () => {
    expect(isPrivateIp('127.0.0.1')).toBe(true);
    expect(isPrivateIp('10.0.0.5')).toBe(true);
    expect(isPrivateIp('172.16.10.2')).toBe(true);
    expect(isPrivateIp('192.168.1.1')).toBe(true);
    expect(isPrivateIp('169.254.169.254')).toBe(true);
    expect(isPrivateIp('::1')).toBe(true);
    expect(isPrivateIp('fd12:3456::1')).toBe(true);
    expect(isPrivateIp('fe80::1')).toBe(true);
    expect(isPrivateIp('::ffff:127.0.0.1')).toBe(true);
  });

  it('allows public IPv4 and IPv6 addresses', () => {
    expect(isPrivateIp('93.184.216.34')).toBe(false);
    expect(isPrivateIp('2606:4700:4700::1111')).toBe(false);
  });
});

describe('isBlockedHostname', () => {
  it('blocks localhost and internal suffixes', () => {
    expect(isBlockedHostname('localhost')).toBe(true);
    expect(isBlockedHostname('api.localhost')).toBe(true);
    expect(isBlockedHostname('printer.local')).toBe(true);
    expect(isBlockedHostname('metadata.google.internal')).toBe(true);
    expect(isBlockedHostname('example.com')).toBe(false);
  });
});

describe('assertSafePublicUrl', () => {
  it('rejects private IPs, credentials, non-http schemes, and private DNS resolutions', async () => {
    await expect(assertSafePublicUrl('http://127.0.0.1:3000')).rejects.toThrow(/blocked/i);
    await expect(assertSafePublicUrl('http://169.254.169.254/latest/meta-data')).rejects.toThrow(
      /blocked/i,
    );
    await expect(assertSafePublicUrl('http://localhost/admin')).rejects.toThrow(/blocked/i);
    await expect(assertSafePublicUrl('https://user:pass@example.com')).rejects.toThrow(
      /credentials/i,
    );
    await expect(assertSafePublicUrl('file:///etc/passwd')).rejects.toThrow(/http and https/i);

    await expect(
      assertSafePublicUrl('https://rebind.example', async () => [
        { address: '10.0.0.1', family: 4 },
      ]),
    ).rejects.toThrow(/private IP/i);
  });

  it('accepts public URLs resolving to public IPs', async () => {
    const url = await assertSafePublicUrl('https://example.com/post', async () => [
      { address: '93.184.216.34', family: 4 },
    ]);
    expect(url.hostname).toBe('example.com');
  });
});
