/**
 * Page counts for party.dillonco.de, sent to its own Umami at analytics.kiteware.com. A copy of
 * this app anywhere else loads none of it. /privacy (Privacy.tsx) says what is sent: change the
 * two together, and ANALYTICS_HOST in server/app.ts if the address ever moves.
 */
const COUNTED_HOST = 'party.dillonco.de';

/** client/public/umami.js, a pinned copy of Umami 3.5.1's script (MIT), sends nothing while this is set. */
const OFF_KEY = 'umami.disabled';

type Payload = Record<string, unknown> & { url?: string; referrer?: string };

declare global {
  interface Window {
    umamiConfig?: Record<string, unknown>;
  }
}

export const countsVisits = (): boolean => window.location.hostname === COUNTED_HOST;

export function visitsOff(): boolean {
  try {
    return window.localStorage.getItem(OFF_KEY) !== null;
  } catch {
    return false;
  }
}

/** False when the browser won't let the choice be saved. */
export function setVisitsOff(off: boolean): boolean {
  try {
    if (off) window.localStorage.setItem(OFF_KEY, '1');
    else window.localStorage.removeItem(OFF_KEY);
    return true;
  } catch {
    return false;
  }
}

/** Without the query, the #fragment, or the room id, which is all anyone needs to get into a game. */
function clean(url: string | undefined): string | undefined {
  return url?.split(/[?#]/)[0]?.replace(/\/(j|host)\/[^/]+/, '/$1/:room');
}

export function countVisits(): void {
  const path = window.location.pathname;
  // The deck builder is the presenter's own, so it's never counted.
  if (!countsVisits() || path === '/admin' || path.startsWith('/admin/')) return;

  window.umamiConfig = {
    websiteId: 'e21eaf21-21e1-41d6-80e9-932ec22a3616',
    hostUrl: 'https://analytics.kiteware.com',
    doNotTrack: true,
    excludeSearch: true,
    excludeHash: true,
    beforeSend: (_type: string, payload?: Payload) => {
      const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl;
      if (!payload || gpc === true) return null;
      const { title: _title, ...rest } = payload;
      return { ...rest, url: clean(payload.url), referrer: clean(payload.referrer) };
    },
  };
  const script = document.createElement('script');
  script.src = '/umami.js';
  document.head.append(script);
}
