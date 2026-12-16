import { APPLE_PAY_SDK_URL, GOOGLE_PAY_SDK_URL } from './constants';

const findWalletScriptElement = (url: string) =>
  document.querySelector(`script[src="${url}"]`);

const preloadWalletScript = (url: string, crossOrigin?: string): void => {
  if (typeof document === 'undefined') {
    return;
  }

  const existing = findWalletScriptElement(url);
  if (existing && existing.getAttribute('data-error') === 'true') {
    existing.remove();
  } else if (existing) {
    return;
  }

  const script = document.createElement('script');
  script.src = url;
  script.async = true;
  if (crossOrigin) {
    script.crossOrigin = crossOrigin;
  }
  script.onload = () => {
    script.setAttribute('data-loaded', 'true');
  };
  script.onerror = () => {
    script.setAttribute('data-error', 'true');
  };
  document.head.append(script);
};

export const preloadApplePayScript = (): void =>
  preloadWalletScript(APPLE_PAY_SDK_URL, 'anonymous');

export const preloadGooglePayScript = (): void =>
  preloadWalletScript(GOOGLE_PAY_SDK_URL);

export const findScriptElement = (url: string, sandbox = false) => {
  const scripts = document.querySelectorAll(`script[src="${url}"]`);

  for (let index = 0; index < scripts.length; index += 1) {
    const script = scripts.item(index);

    if (!script) {
      continue;
    }

    const isSandboxScript = script.getAttribute('data-env') === 'sandbox';

    if (isSandboxScript === sandbox) {
      return script;
    }
  }

  return null;
};

export interface InjectScriptElementOptions {
  url: string;
  sandbox: boolean;
  onSuccess: () => void;
  onError: () => void;
}

export const injectScriptElement = ({
  url,
  sandbox,
  onSuccess,
  onError,
}: InjectScriptElementOptions) => {
  const script = document.createElement('script');
  script.src = url;
  script.async = true;
  script.onerror = onError;
  script.onload = onSuccess;

  if (sandbox) {
    script.setAttribute('data-env', 'sandbox');
  }

  document.head.insertBefore(script, document.head.firstElementChild);
};
