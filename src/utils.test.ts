import { APPLE_PAY_SDK_URL, GOOGLE_PAY_SDK_URL } from './constants';
import {
  findScriptElement,
  injectScriptElement,
  preloadApplePayScript,
  preloadGooglePayScript,
} from './utils';

describe('findScriptElement', () => {
  it('should return null if no script element is found', () => {
    const url = 'https://pay.guesty.com/tokenization/v1/init.js';
    const script = findScriptElement(url);

    expect(script).toBeNull();
  });

  it('should return the script element if it is found', () => {
    const url = 'https://pay.guesty.com/tokenization/v1/init.js';
    const script = document.createElement('script');
    script.src = url;
    script.async = true;
    document.head.appendChild(script);

    const foundScript = findScriptElement(url);

    expect(foundScript).toBe(script);
  });

  it('should match sandbox scripts separately from production scripts', () => {
    const url = 'https://pay.guesty.com/tokenization/v3/init.js';
    const productionScript = document.createElement('script');
    productionScript.src = url;
    document.head.appendChild(productionScript);

    const sandboxScript = document.createElement('script');
    sandboxScript.src = url;
    sandboxScript.setAttribute('data-env', 'sandbox');
    document.head.appendChild(sandboxScript);

    expect(findScriptElement(url, false)).toBe(productionScript);
    expect(findScriptElement(url, true)).toBe(sandboxScript);
  });
});

describe('injectScriptElement', () => {
  beforeEach(() => {
    document.head.innerHTML = '';
  });

  it('should inject a script element', () => {
    const url = 'https://pay.guesty.com/tokenization/v1/init.js';
    const onSuccess = jest.fn();
    const onError = jest.fn();

    injectScriptElement({ url, sandbox: false, onSuccess, onError });

    const script = document.head.querySelector('script');
    if (!script) {
      throw new Error('Script element not found');
    }

    expect(script).toBeInstanceOf(HTMLScriptElement);
    expect(script.src).toBe(url);
    expect(script.async).toBe(true);
    expect(script.getAttribute('data-env')).toBeNull();
    expect(script.onerror).toBe(onError);
    expect(script.onload).toBe(onSuccess);
  });

  it('should inject a script element with sandbox env attribute', () => {
    const url = 'https://pay.guesty.com/tokenization/v1/init.js';
    const onSuccess = jest.fn();
    const onError = jest.fn();

    injectScriptElement({ url, sandbox: true, onSuccess, onError });

    const script = document.head.querySelector('script');
    if (!script) {
      throw new Error('Script element not found');
    }

    expect(script).toBeInstanceOf(HTMLScriptElement);
    expect(script.src).toBe(url);
    expect(script.async).toBe(true);
    expect(script.getAttribute('data-env')).toBe('sandbox');
    expect(script.onerror).toBe(onError);
    expect(script.onload).toBe(onSuccess);
  });
});

describe('preloadApplePayScript', () => {
  beforeEach(() => {
    document.head.innerHTML = '';
  });

  it('should inject the Apple Pay SDK script once', () => {
    preloadApplePayScript();
    preloadApplePayScript();

    const script = document.querySelector(
      `script[src="${APPLE_PAY_SDK_URL}"]`
    ) as HTMLScriptElement | null;
    if (!script) {
      throw new Error('Apple Pay script not found');
    }
    expect(script.async).toBe(true);
    expect(script.crossOrigin).toBe('anonymous');
  });

  it('should not inject again when the script is already loaded', () => {
    const script = document.createElement('script');
    script.src = APPLE_PAY_SDK_URL;
    script.setAttribute('data-loaded', 'true');
    document.head.appendChild(script);

    preloadApplePayScript();

    const scripts = document.querySelectorAll(
      `script[src="${APPLE_PAY_SDK_URL}"]`
    );
    expect(scripts).toHaveLength(1);
    expect(scripts[0]).toBe(script);
  });

  it('should replace a script that failed to load', () => {
    const script = document.createElement('script');
    script.src = APPLE_PAY_SDK_URL;
    script.setAttribute('data-error', 'true');
    document.head.appendChild(script);

    preloadApplePayScript();

    const scripts = document.querySelectorAll(
      `script[src="${APPLE_PAY_SDK_URL}"]`
    );
    expect(scripts).toHaveLength(1);
    expect(scripts[0]).not.toBe(script);
    expect(scripts[0].hasAttribute('data-error')).toBe(false);
  });
});

describe('preloadGooglePayScript', () => {
  beforeEach(() => {
    document.head.innerHTML = '';
  });

  it('should inject the Google Pay SDK script once', () => {
    preloadGooglePayScript();
    preloadGooglePayScript();

    const scripts = document.querySelectorAll<HTMLScriptElement>(
      `script[src="${GOOGLE_PAY_SDK_URL}"]`
    );
    expect(scripts).toHaveLength(1);
    expect(scripts[0].async).toBe(true);
    expect(scripts[0].hasAttribute('crossorigin')).toBe(false);
  });

  it('should mark the script as loaded or failed', () => {
    preloadGooglePayScript();

    const script = document.querySelector<HTMLScriptElement>(
      `script[src="${GOOGLE_PAY_SDK_URL}"]`
    );
    if (!script || !script.onload || !script.onerror) {
      throw new Error('Google Pay script not found');
    }

    script.onload(new Event('load'));
    expect(script.getAttribute('data-loaded')).toBe('true');

    script.onerror(new Event('error'));
    expect(script.getAttribute('data-error')).toBe('true');
  });
});
