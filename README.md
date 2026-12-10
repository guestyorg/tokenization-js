# [Guesty Tokenization JS SDK](https://github.com/guestyorg/tokenization-js/wiki)

There are two ways to integrate the SDK:

### Manually include a script tag

Add a script tag to your application `head` or `body`.
This loads `guestyTokenization` object to the global `window` scope of the browser

```html
<script src="https://pay.guesty.com/tokenization/v3/init.js"></script>
```

### Use it as an ES module

Advantages of loading the SDK as a module:

- loads script asynchronously to ensure page rendering isn't blocked
- returns a Promise to know when script loading is complete
- resolves to `null` if called in a server environment

#### Note: To be PCI-compliant, you must load the SDK directly from https://pay.guesty.com (either by adding a script tag or using the ES module). You cannot include it in a bundle or host it yourself.

## Installation

Use `npm` to install the Guesty Tokenization JS module:

```sh
npm install @guestyorg/tokenization-js
```

## Usage

Import the `loadScript` function for asynchronously loading the Guesty Tokenization JS SDK

### loadScript(options?)

- accepts an `options` object to configure script URL and attributes
- returns a Promise that resolves with `window.guestyTokenization` after the SDK is finished loading

#### options

- `sandbox` - load the SDK in a sandbox mode
- `version` - SDK version to load (default: `v1`). Supported values: `v1`, `v2`, `v3`
- `preloadApplePay` - `v3` only. Starts downloading Apple's Pay JS in parallel with the SDK without blocking `loadScript()`. Equivalent to `data-preload-apple-pay="true"` on the script tag
- `preloadGooglePay` - `v3` only. Starts downloading Google's Pay JS in parallel with the SDK without blocking `loadScript()`. Equivalent to `data-preload-google-pay="true"` on the script tag

```js
loadScript({ sandbox: true, version: 'v3' });
```

This is equivalent to the following script:

```html
<script
  src="https://pay.guesty.com/tokenization/v3/init.js"
  data-env="sandbox"
></script>
```

#### Async/Await

```js
import { loadScript } from '@guestyorg/tokenization-js';

try {
  const guestyTokenization = await loadScript({ version: 'v3' });
  // Guesty Tokenization JS SDK is loaded and ready to use
} catch (error) {
  console.error('Failed to load the Guesty Tokenization JS SDK script', error);
}
```

#### Promises

```js
import { loadScript } from '@guestyorg/tokenization-js';

loadScript({ version: 'v3' })
  .then((guestyTokenization) => {
    // Guesty Tokenization JS SDK is loaded and ready to use
  })
  .catch((error) => {
    console.error(
      'Failed to load the Guesty Tokenization JS SDK script',
      error
    );
  });
```

## Apple Pay (v3)

v3 supports Apple Pay for partner-hosted checkout pages: a card/Apple Pay selector in the hosted iframe and an Apple Pay button on your page via `guestyTokenization.applePay`.

See the [v3 integration guide](https://github.com/guestyorg/tokenization-js/wiki/v3-Integration) and [v3 API reference](https://github.com/guestyorg/tokenization-js/wiki/v3-Reference) for `render({ applePayEnabled, appleMerchantId })`, `applePay.isAvailable()`, `applePay.mount()`, the wallet token shape, and charging through the Booking Engine instant-charge API.

## TypeScript Support

This package includes TypeScript type definitions for the Guesty Tokenization JS SDK. This includes types for the `window.guestyTokenization` namespace. We support projects using TypeScript versions >= 3.8.
