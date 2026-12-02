import { APPLE_PAY_SDK_URL } from './constants';

export const findApplePayScriptElement = () =>
  document.querySelector(`script[src="${APPLE_PAY_SDK_URL}"]`);

export const preloadApplePayScript = (): void => {
  if (typeof document === 'undefined') {
    return;
  }

  const existing = findApplePayScriptElement();

  if (
    existing &&
    (existing.getAttribute('data-loaded') === 'true' ||
      existing.getAttribute('data-error') === 'true')
  ) {
    return;
  }

  if (existing) {
    return;
  }

  const script = document.createElement('script');
  script.src = APPLE_PAY_SDK_URL;
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.onload = () => {
    script.setAttribute('data-loaded', 'true');
  };
  script.onerror = () => {
    script.setAttribute('data-error', 'true');
  };
  document.head.append(script);
};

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
