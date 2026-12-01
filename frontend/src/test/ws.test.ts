import { describe, it, expect, afterEach, vi } from 'vitest';
import { getBedWebSocketUrl } from '../lib/ws';

describe('getBedWebSocketUrl', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it('uses Akamai wss endpoint when hosted on *.vercel.app without env overrides', () => {
    vi.stubGlobal('location', {
      protocol: 'https:',
      hostname: 'hospital-intelligence-platform-murex.vercel.app',
      host: 'hospital-intelligence-platform-murex.vercel.app',
      port: '',
    });

    expect(getBedWebSocketUrl('abc.def')).toBe(
      'wss://172-234-217-221.ip.linodeusercontent.com/ws/beds?token=abc.def'
    );
  });

  it('uses localhost:8080 when running Vite dev server on port 5173 or 3000', () => {
    vi.stubGlobal('location', {
      protocol: 'http:',
      hostname: 'localhost',
      host: 'localhost:3000',
      port: '3000',
    });

    expect(getBedWebSocketUrl('tok 1')).toBe('ws://localhost:8080/ws/beds?token=tok%201');
  });

  it('falls back to same-origin host when served directly from Akamai Nginx', () => {
    vi.stubGlobal('location', {
      protocol: 'https:',
      hostname: '172-234-217-221.ip.linodeusercontent.com',
      host: '172-234-217-221.ip.linodeusercontent.com',
      port: '',
    });

    expect(getBedWebSocketUrl('xyz')).toBe(
      'wss://172-234-217-221.ip.linodeusercontent.com/ws/beds?token=xyz'
    );
  });

  it('respects VITE_WS_BASE_URL when configured', () => {
    vi.stubEnv('VITE_WS_BASE_URL', 'https://ws.example.com/');
    expect(getBedWebSocketUrl('xyz')).toBe('wss://ws.example.com/ws/beds?token=xyz');
  });
});
