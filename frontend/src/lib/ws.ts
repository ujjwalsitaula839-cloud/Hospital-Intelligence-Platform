const DEFAULT_VERCEL_WS_HOST = '172-234-217-221.ip.linodeusercontent.com';

/**
 * Resolve the WebSocket endpoint for `/ws/beds`.
 * Vercel rewrites only proxy HTTP(S) traffic and do not terminate persistent WebSockets,
 * so deployments on `*.vercel.app` connect directly to the Akamai WebSocket gateway.
 */
export function getBedWebSocketUrl(token: string): string {
  const explicitWs = import.meta.env.VITE_WS_BASE_URL as string | undefined;
  if (explicitWs) {
    const normalized = explicitWs.replace(/\/$/, '').replace(/^http/, 'ws');
    return `${normalized}/ws/beds?token=${encodeURIComponent(token)}`;
  }

  const apiBase = import.meta.env.VITE_API_BASE_URL as string | undefined;
  if (apiBase) {
    const normalized = apiBase.replace(/\/$/, '').replace(/^http/, 'ws');
    return `${normalized}/ws/beds?token=${encodeURIComponent(token)}`;
  }

  if (window.location.port === '5173' || window.location.port === '3000') {
    return `ws://localhost:8080/ws/beds?token=${encodeURIComponent(token)}`;
  }

  if (window.location.hostname.endsWith('.vercel.app')) {
    return `wss://${DEFAULT_VERCEL_WS_HOST}/ws/beds?token=${encodeURIComponent(token)}`;
  }

  const wsProtocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  return `${wsProtocol}//${window.location.host}/ws/beds?token=${encodeURIComponent(token)}`;
}
