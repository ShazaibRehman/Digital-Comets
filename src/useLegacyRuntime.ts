import { useLayoutEffect } from 'react';
import { legacyScripts, type LegacyScriptDef } from './legacyRuntimeData';

declare global {
  interface Window {
    __dcLegacyRuntimeMounted?: boolean;
    __dcWindowLoadCompleted?: boolean;
  }
}

function injectScript(definition: LegacyScriptDef): Promise<void> {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');

    if (definition.type) {
      script.type = definition.type;
    }

    if (definition.crossorigin) {
      script.crossOrigin = '';
    }

    if (definition.src) {
      script.src = definition.src;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error(`Failed to load script: ${definition.src}`));
      document.body.appendChild(script);
      return;
    }

    script.text = definition.content ?? '';
    document.body.appendChild(script);
    resolve();
  });
}

export function useLegacyRuntime() {
  useLayoutEffect(() => {
    if (window.__dcLegacyRuntimeMounted) return;

    window.__dcLegacyRuntimeMounted = true;
    let cancelled = false;
    const originalAddEventListener = window.addEventListener.bind(window);

    window.__dcWindowLoadCompleted = document.readyState === 'complete';
    if (!window.__dcWindowLoadCompleted) {
      originalAddEventListener(
        'load',
        () => {
          window.__dcWindowLoadCompleted = true;
        },
        { once: true }
      );
    }

    window.addEventListener = function patchedAddEventListener(
      type: string,
      listener: EventListenerOrEventListenerObject | null,
      options?: boolean | AddEventListenerOptions
    ) {
      originalAddEventListener(type, listener as EventListenerOrEventListenerObject, options);

      if (type !== 'load' || !listener || !window.__dcWindowLoadCompleted) {
        return;
      }

      setTimeout(() => {
        if (cancelled) return;

        const event = new Event('load');
        if (typeof listener === 'function') {
          listener.call(window, event);
          return;
        }

        listener.handleEvent(event);
      }, 0);
    };

    const run = async () => {
      for (const scriptDef of legacyScripts) {
        if (cancelled) return;
        try {
          await injectScript(scriptDef);
        } catch (error) {
          console.error('Legacy script failed to load:', scriptDef.src, error);
        }
      }
    };

    void run();

    return () => {
      cancelled = true;
      if (window.addEventListener !== originalAddEventListener) {
        window.addEventListener = originalAddEventListener;
      }
    };
  }, []);
}
