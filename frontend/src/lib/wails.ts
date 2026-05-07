/**
 * Waits for the Wails Go runtime bridge to be fully ready with service bindings.
 * In wails dev mode, window['go'] is set to an empty {} first, then service
 * keys are registered asynchronously. We must wait for the actual service
 * binding to exist before making any calls.
 */
export const waitForWailsRuntime = (): Promise<boolean> => {
  return new Promise((resolve) => {
    const isReady = () => {
      try {
        return (
          typeof window !== 'undefined' &&
          (window as any)['go'] !== undefined &&
          (window as any)['go']['service'] !== undefined &&
          (window as any)['go']['service']['DatabaseService'] !== undefined
        );
      } catch {
        return false;
      }
    };

    if (isReady()) {
      resolve(true);
      return;
    }

    let elapsed = 0;
    const interval = setInterval(() => {
      elapsed += 100;
      if (isReady()) {
        clearInterval(interval);
        resolve(true);
      } else if (elapsed >= 8000) {
        clearInterval(interval);
        console.error('[GuardianGo] Wails runtime timed out after 8s. window.go.service:', (window as any)['go']?.['service']);
        resolve(false);
      }
    }, 100);
  });
};

