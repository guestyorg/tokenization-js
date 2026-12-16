import { loadScript } from './loadScript';
import { APPLE_PAY_SDK_URL, GOOGLE_PAY_SDK_URL } from './constants';
import * as utils from './utils';

const NAMESPACE = 'guestyTokenization';

describe('loadScript', () => {
  const injectScriptElementSpy = jest.spyOn(utils, 'injectScriptElement');
  const preloadApplePayScriptSpy = jest.spyOn(utils, 'preloadApplePayScript');
  const preloadGooglePayScriptSpy = jest.spyOn(utils, 'preloadGooglePayScript');
  const guestyTokenizationMock = {
    render: jest.fn(),
    destroy: jest.fn(),
    submit: jest.fn(),
    validate: jest.fn(),
  };

  const guestyTokenizationV3Mock = {
    ...guestyTokenizationMock,
    handle3DSChallenge: jest.fn(),
  };

  beforeEach(() => {
    document.head.innerHTML = '';
  });

  afterEach(() => {
    injectScriptElementSpy.mockClear();
    preloadApplePayScriptSpy.mockClear();
    preloadGooglePayScriptSpy.mockClear();
    delete window[NAMESPACE];
  });

  it('should return a promise', () => {
    expect(loadScript()).toBeInstanceOf(Promise);
  });

  it('should resolve with the global Guesty Tokenization object if it exists', async () => {
    document.head.innerHTML =
      '<script src="https://pay.guesty.com/tokenization/v1/init.js"></script>';
    window[NAMESPACE] = guestyTokenizationMock;

    const response = await loadScript();
    expect(injectScriptElementSpy).not.toHaveBeenCalled();
    expect(response).toEqual(guestyTokenizationMock);
  });

  it('should call injectScriptElement with the correct arguments if called without options', async () => {
    injectScriptElementSpy.mockImplementation(
      ({ onSuccess }: utils.InjectScriptElementOptions) => {
        window[NAMESPACE] = guestyTokenizationMock;

        process.nextTick(() => onSuccess());
      }
    );

    expect(window[NAMESPACE]).toBeUndefined();
    const response = await loadScript();
    expect(injectScriptElementSpy).toHaveBeenCalledWith({
      url: 'https://pay.guesty.com/tokenization/v1/init.js',
      sandbox: false,
      onSuccess: expect.any(Function),
      onError: expect.any(Function),
    });
    expect(response).toEqual(window[NAMESPACE]);
  });

  it('should call injectScriptElement with the correct arguments if called with options', async () => {
    injectScriptElementSpy.mockImplementation(
      ({ onSuccess }: utils.InjectScriptElementOptions) => {
        window[NAMESPACE] = guestyTokenizationMock;

        process.nextTick(() => onSuccess());
      }
    );

    expect(window[NAMESPACE]).toBeUndefined();
    const response = await loadScript({ sandbox: true });
    expect(injectScriptElementSpy).toHaveBeenLastCalledWith({
      url: 'https://pay.guesty.com/tokenization/v1/init.js',
      sandbox: true,
      onSuccess: expect.any(Function),
      onError: expect.any(Function),
    });
    expect(response).toEqual(window[NAMESPACE]);

    const response2 = await loadScript({ version: 'v1' });
    expect(injectScriptElementSpy).toHaveBeenLastCalledWith({
      url: 'https://pay.guesty.com/tokenization/v1/init.js',
      sandbox: false,
      onSuccess: expect.any(Function),
      onError: expect.any(Function),
    });
    expect(response2).toEqual(window[NAMESPACE]);

    const response3 = await loadScript({ version: 'v2' });
    expect(injectScriptElementSpy).toHaveBeenLastCalledWith({
      url: 'https://pay.guesty.com/tokenization/v2/init.js',
      sandbox: false,
      onSuccess: expect.any(Function),
      onError: expect.any(Function),
    });
    expect(response3).toEqual(window[NAMESPACE]);

    injectScriptElementSpy.mockImplementation(
      ({ onSuccess }: utils.InjectScriptElementOptions) => {
        window[NAMESPACE] = guestyTokenizationV3Mock;
        process.nextTick(() => onSuccess());
      }
    );

    const response4 = await loadScript({ version: 'v3' });
    expect(injectScriptElementSpy).toHaveBeenLastCalledWith({
      url: 'https://pay.guesty.com/tokenization/v3/init.js',
      sandbox: false,
      onSuccess: expect.any(Function),
      onError: expect.any(Function),
    });
    expect(response4).toEqual(window[NAMESPACE]);
  });

  it('should not reuse a v1 namespace when loading v3', async () => {
    document.head.innerHTML =
      '<script src="https://pay.guesty.com/tokenization/v3/init.js"></script>';
    window[NAMESPACE] = guestyTokenizationMock;

    injectScriptElementSpy.mockImplementation(
      ({ onSuccess }: utils.InjectScriptElementOptions) => {
        window[NAMESPACE] = guestyTokenizationV3Mock;
        process.nextTick(() => onSuccess());
      }
    );

    const response = await loadScript({ version: 'v3' });

    expect(injectScriptElementSpy).toHaveBeenCalled();
    expect(response).toEqual(guestyTokenizationV3Mock);
  });

  it('should not reuse a production script when sandbox is requested', async () => {
    document.head.innerHTML =
      '<script src="https://pay.guesty.com/tokenization/v3/init.js"></script>';
    window[NAMESPACE] = guestyTokenizationV3Mock;

    injectScriptElementSpy.mockImplementation(
      ({ onSuccess }: utils.InjectScriptElementOptions) => {
        window[NAMESPACE] = guestyTokenizationV3Mock;
        process.nextTick(() => onSuccess());
      }
    );

    await loadScript({ version: 'v3', sandbox: true });

    expect(injectScriptElementSpy).toHaveBeenCalledWith({
      url: 'https://pay.guesty.com/tokenization/v3/init.js',
      sandbox: true,
      onSuccess: expect.any(Function),
      onError: expect.any(Function),
    });
  });

  it('should reject when the loaded namespace does not match the requested version', async () => {
    injectScriptElementSpy.mockImplementation(
      ({ onSuccess }: utils.InjectScriptElementOptions) => {
        window[NAMESPACE] = guestyTokenizationMock;
        process.nextTick(() => onSuccess());
      }
    );

    await expect(loadScript({ version: 'v3' })).rejects.toEqual(
      new Error('Guesty Tokenization is not available')
    );
    expect(window[NAMESPACE]).toBeUndefined();
  });

  it('should reject if the script fails to load', async () => {
    injectScriptElementSpy.mockImplementation(
      ({ onError }: utils.InjectScriptElementOptions) => {
        process.nextTick(() => onError());
      }
    );

    expect(window[NAMESPACE]).toBeUndefined();
    await expect(loadScript()).rejects.toEqual(
      new Error(
        'The script https://pay.guesty.com/tokenization/v1/init.js failed to load'
      )
    );
    expect(window[NAMESPACE]).toBeUndefined();
  });

  it('should reject if the script loaded but no guestyTokenization added on window', async () => {
    injectScriptElementSpy.mockImplementation(
      ({ onSuccess }: utils.InjectScriptElementOptions) => {
        process.nextTick(() => onSuccess());
      }
    );

    expect(window[NAMESPACE]).toBeUndefined();
    await expect(loadScript()).rejects.toEqual(
      new Error('Guesty Tokenization is not available')
    );
  });

  it('should preload Apple Pay when requested for v3 without blocking loadScript', async () => {
    document.head.innerHTML = `<script src="https://pay.guesty.com/tokenization/v3/init.js"></script>`;
    window[NAMESPACE] = guestyTokenizationV3Mock;

    const response = await loadScript({
      version: 'v3',
      preloadApplePay: true,
    });

    expect(preloadApplePayScriptSpy).toHaveBeenCalled();
    expect(injectScriptElementSpy).not.toHaveBeenCalled();
    expect(response).toEqual(guestyTokenizationV3Mock);
  });

  it('should not preload Apple Pay for v1', async () => {
    injectScriptElementSpy.mockImplementation(
      ({ onSuccess }: utils.InjectScriptElementOptions) => {
        window[NAMESPACE] = guestyTokenizationMock;
        process.nextTick(() => onSuccess());
      }
    );

    await loadScript({ version: 'v1', preloadApplePay: true });

    expect(preloadApplePayScriptSpy).not.toHaveBeenCalled();
    expect(
      document.querySelector(`script[src="${APPLE_PAY_SDK_URL}"]`)
    ).toBeNull();
  });

  it('should preload Apple Pay on a fresh v3 load', async () => {
    injectScriptElementSpy.mockImplementation(
      ({ onSuccess }: utils.InjectScriptElementOptions) => {
        window[NAMESPACE] = guestyTokenizationV3Mock;
        process.nextTick(() => onSuccess());
      }
    );

    const response = await loadScript({
      version: 'v3',
      preloadApplePay: true,
    });

    expect(preloadApplePayScriptSpy).toHaveBeenCalledTimes(1);
    expect(injectScriptElementSpy).toHaveBeenCalled();
    expect(response).toEqual(guestyTokenizationV3Mock);
  });

  it('should not preload Apple Pay for v2', async () => {
    injectScriptElementSpy.mockImplementation(
      ({ onSuccess }: utils.InjectScriptElementOptions) => {
        window[NAMESPACE] = guestyTokenizationMock;
        process.nextTick(() => onSuccess());
      }
    );

    await loadScript({ version: 'v2', preloadApplePay: true });

    expect(preloadApplePayScriptSpy).not.toHaveBeenCalled();
  });

  it('should not preload Apple Pay for v3 when preloadApplePay is false', async () => {
    injectScriptElementSpy.mockImplementation(
      ({ onSuccess }: utils.InjectScriptElementOptions) => {
        window[NAMESPACE] = guestyTokenizationV3Mock;
        process.nextTick(() => onSuccess());
      }
    );

    await loadScript({ version: 'v3', preloadApplePay: false });

    expect(preloadApplePayScriptSpy).not.toHaveBeenCalled();
    expect(
      document.querySelector(`script[src="${APPLE_PAY_SDK_URL}"]`)
    ).toBeNull();
  });

  it('should preload Google Pay on a v3 load when requested', async () => {
    injectScriptElementSpy.mockImplementation(
      ({ onSuccess }: utils.InjectScriptElementOptions) => {
        window[NAMESPACE] = guestyTokenizationV3Mock;
        process.nextTick(() => onSuccess());
      }
    );

    const response = await loadScript({
      version: 'v3',
      preloadGooglePay: true,
    });

    expect(preloadGooglePayScriptSpy).toHaveBeenCalledTimes(1);
    expect(preloadApplePayScriptSpy).not.toHaveBeenCalled();
    expect(
      document.querySelector(`script[src="${GOOGLE_PAY_SDK_URL}"]`)
    ).not.toBeNull();
    expect(response).toEqual(guestyTokenizationV3Mock);
  });

  it('should preload Google Pay when the v3 script is already loaded', async () => {
    document.head.innerHTML = `<script src="https://pay.guesty.com/tokenization/v3/init.js"></script>`;
    window[NAMESPACE] = guestyTokenizationV3Mock;

    const response = await loadScript({
      version: 'v3',
      preloadGooglePay: true,
    });

    expect(preloadGooglePayScriptSpy).toHaveBeenCalledTimes(1);
    expect(injectScriptElementSpy).not.toHaveBeenCalled();
    expect(response).toEqual(guestyTokenizationV3Mock);
  });

  it('should not preload Google Pay for v3 when preloadGooglePay is false', async () => {
    injectScriptElementSpy.mockImplementation(
      ({ onSuccess }: utils.InjectScriptElementOptions) => {
        window[NAMESPACE] = guestyTokenizationV3Mock;
        process.nextTick(() => onSuccess());
      }
    );

    await loadScript({ version: 'v3', preloadGooglePay: false });

    expect(preloadGooglePayScriptSpy).not.toHaveBeenCalled();
    expect(
      document.querySelector(`script[src="${GOOGLE_PAY_SDK_URL}"]`)
    ).toBeNull();
  });

  it.each(['v1', 'v2'] as const)(
    'should not preload Google Pay for %s',
    async (version) => {
      injectScriptElementSpy.mockImplementation(
        ({ onSuccess }: utils.InjectScriptElementOptions) => {
          window[NAMESPACE] = guestyTokenizationMock;
          process.nextTick(() => onSuccess());
        }
      );

      await loadScript({ version, preloadGooglePay: true });

      expect(preloadGooglePayScriptSpy).not.toHaveBeenCalled();
      expect(
        document.querySelector(`script[src="${GOOGLE_PAY_SDK_URL}"]`)
      ).toBeNull();
    }
  );
});
