import {site} from './content';

interface TawkAPI {
  onLoad?: () => void;
  onChatMinimized?: () => void;
  showWidget?: () => void;
  hideWidget?: () => void;
  maximize?: () => void;
}
declare global {
  interface Window {
    Tawk_API?: TawkAPI;
    Tawk_LoadStart?: Date;
  }
}

let widgetReady: Promise<TawkAPI> | null = null;

export function validChatUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname === 'embed.tawk.to' && !url.port && !url.username && !url.password
      && /^\/[a-zA-Z0-9]+\/[a-zA-Z0-9]+\/?$/.test(url.pathname) && !url.search && !url.hash;
  } catch { return false; }
}

export function chatIsConfigured() { return validChatUrl(site.tawkEmbedUrl); }

/** Load the real guest-chat SDK only when the visitor asks to open it. */
export async function openLiveChat(embedUrl = site.tawkEmbedUrl) {
  if (!validChatUrl(embedUrl)) throw new Error('Chat is not connected.');
  if (!widgetReady) {
    widgetReady = new Promise<TawkAPI>((resolve, reject) => {
      const api = window.Tawk_API = window.Tawk_API || {};
      if (api.maximize && api.showWidget) { resolve(api); return; }
      const script = document.createElement('script');
      const previousLoad = api.onLoad;
      const previousMinimized = api.onChatMinimized;
      let settled = false;
      const fail = () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timeout);
        script.remove();
        api.onLoad = previousLoad;
        api.onChatMinimized = previousMinimized;
        reject(new Error('Chat could not open. Please try again.'));
      };
      const timeout = window.setTimeout(fail, 12000);
      api.onLoad = () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timeout);
        try { previousLoad?.(); }
        finally { resolve(window.Tawk_API || api); }
      };
      api.onChatMinimized = () => {
        previousMinimized?.();
        window.Tawk_API?.hideWidget?.();
      };
      window.Tawk_LoadStart = new Date();
      script.async = true;
      script.charset = 'UTF-8';
      script.crossOrigin = 'anonymous';
      script.src = embedUrl;
      script.dataset.agbkChat = 'true';
      script.onerror = fail;
      document.head.append(script);
    }).catch(error => { widgetReady = null; throw error; });
  }
  const api = await widgetReady;
  if (!api.showWidget || !api.maximize) throw new Error('Chat could not open. Please try again.');
  api.showWidget();
  api.maximize();
}
