const SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

/** The part of https://developers.cloudflare.com/turnstile/ that the form uses. */
interface Turnstile {
  render(container: HTMLElement, options: Record<string, unknown>): string | undefined;
  execute(widget: string): void;
  reset(widget: string): void;
}

declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

let loading: Promise<Turnstile> | undefined;

function load(): Promise<Turnstile> {
  loading ??= new Promise<Turnstile>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = SCRIPT;
    script.onload = () => {
      if (window.turnstile) resolve(window.turnstile);
      else reject(new Error('Turnstile is not available'));
    };
    script.onerror = () => {
      script.remove();
      reject(new Error('Turnstile could not be loaded'));
    };
    document.head.append(script);
  }).catch((error: unknown) => {
    // The next attempt tries again.
    loading = undefined;
    throw error;
  });
  return loading;
}

/**
 * Widget that stays hidden unless Cloudflare needs the visitor to do something. The API accepts each
 * token once, so every call to `getToken` runs a new challenge.
 */
export function createTurnstile(container: HTMLElement, siteKey: string) {
  let widget: string | undefined;
  let settle: { resolve: (token: string) => void; reject: (error: Error) => void } | undefined;

  const fail = (reason: string) => () => {
    settle?.reject(new Error(`Turnstile: ${reason}`));
    // Tells Turnstile that the form already shows the error.
    return true;
  };

  const render = (turnstile: Turnstile) =>
    turnstile.render(container, {
      sitekey: siteKey,
      // The API rejects any other action.
      action: 'contact',
      execution: 'execute',
      appearance: 'interaction-only',
      size: 'flexible',
      theme: document.documentElement.dataset['theme'] ?? 'auto',
      language: document.documentElement.lang,
      retry: 'never',
      'refresh-expired': 'manual',
      'refresh-timeout': 'manual',
      'response-field': false,
      callback: (token: string) => settle?.resolve(token),
      'error-callback': fail('error'),
      'timeout-callback': fail('timeout'),
      'unsupported-callback': fail('unsupported browser'),
    });

  return {
    /** Optional. Saves time when the form is sent. */
    preload(): void {
      load().catch(() => {});
    },

    async getToken(): Promise<string> {
      const turnstile = await load();
      if (widget) turnstile.reset(widget);
      else widget = render(turnstile);

      const id = widget;
      if (!id) throw new Error('Turnstile: the widget could not be created');
      return new Promise<string>((resolve, reject) => {
        settle = { resolve, reject };
        turnstile.execute(id);
      });
    },
  };
}
