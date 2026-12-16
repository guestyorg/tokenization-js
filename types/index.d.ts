export interface GuestyTokenizationStyles {
  mobileBreakpoint?: number;
  fontFamily?: string;
  fontSizeMd?: number;
  fontSizeLg?: number;
  fontWeightRegular?: number;
  fontWeightBold?: number;
  colorText?: string;
  colorTextError?: string;
  colorBorder?: string;
  colorBorderError?: string;
  colorBorderHover?: string;
  colorPlaceholder?: string;
  colorBackground?: string;
  colorFormBackground?: string;
  colorBackgroundError?: string;
  colorBackgroundDisabled?: string;
  inputHeight?: number;
  inputPadding?: number;
  borderRadius?: number;
}

export interface GuestyTokenizationV3Styles {
  fontFamily?: string;
  fontSizeBase?: number;
  fontSizeMd?: number;
  fontSizeLg?: number;
  fontWeightRegular?: string | number;
  fontWeightBold?: string | number;
  borderRadius?: number;
  inputHeight?: number;
  inputPadding?: number;
  colorText?: string;
  colorTextError?: string;
  colorPlaceholder?: string;
  colorBorder?: string;
  colorBorderFocus?: string;
  colorFormBackground?: string;
  colorInputBackground?: string;
  colorPaymentMethodBackground?: string;
  colorPaymentMethodBackgroundSelected?: string;
  colorPaymentMethodBorder?: string;
  colorPaymentMethodBorderSelected?: string;
  paymentMethodBorderRadius?: number;
  // Explicitly unsupported in v3.
  mobileBreakpoint?: never;
  colorBorderError?: never;
  colorBorderHover?: never;
  colorBackground?: never;
  colorBackgroundError?: never;
  colorBackgroundDisabled?: never;
}

type Section = 'cardholderName' | 'paymentDetails' | 'billingAddress';
type TCardholderNameInput = 'firstName' | 'lastName' | 'cardHolderId';
type TBillingAddressInput = 'street' | 'city' | 'state' | 'zipCode' | 'country';
type TPaymentDetailsInput =
  | 'nameOnCard'
  | 'cardNumber'
  | 'expirationDate'
  | 'csc';
type TBankDetailsInput =
  | 'accountHolderName'
  | 'routingNumber'
  | 'accountNumber'
  | 'accountType'
  | 'entityType';

type TInput =
  | TCardholderNameInput
  | TBillingAddressInput
  | TPaymentDetailsInput
  | TBankDetailsInput;

export interface GuestyTokenizationV1RenderOptions {
  containerId: string;
  providerId: string;
  amount: number;
  currency: string;
  onStatusChange?: (status: boolean) => void;
  styles?: GuestyTokenizationStyles;
  lang?: string;
  initialValues?: {
    [key in Exclude<TInput, 'cardHolderId' | TPaymentDetailsInput>]?: string;
  };
  showInitialValuesToggle?: boolean;
  initialValuesToggleLabel?: string;
  sections?: Section[];
  showSupportedCards?: boolean;
  showPciCompliantLink?: boolean;
  inputsConfig?: {
    [key in TInput]?: {
      label?: string;
      placeholder?: string;
    };
  };
}

export interface GuestyTokenizationV2RenderOptions {
  containerId: string;
  providerId: string;
  onStatusChange?: (status: boolean) => void;
  styles?: GuestyTokenizationStyles;
  lang?: string;
  initialValues?: {
    firstName?: string;
    lastName?: string;
    street?: string;
    city?: string;
    state?: string;
    zipCode?: string;
    country?: string;
  };
  showInitialValuesToggle?: boolean;
  initialValuesToggleLabel?: string;
  sections?: Section[];
  showSupportedCards?: boolean;
  showPciCompliantLink?: boolean;
}

interface GuestyTokenizationV3BaseRenderOptions {
  containerId: string;
  providerId: string;
  onStatusChange?: (status: boolean) => void;
  styles?: GuestyTokenizationV3Styles;
  lang?: string;
  inputsConfig?: {
    [key in TInput]?: {
      label?: string;
      placeholder?: string;
    };
  };
  showReuseCheckbox?: boolean;
  showAddressToggle?: boolean;
  showNameToggle?: boolean;
  addressToggleLabel?: string;
  nameToggleLabel?: string;
  showSupportedCards?: boolean;
  showPciCompliantLink?: boolean;
}

interface GuestyTokenizationV3CountryOption {
  value: string;
  label: string;
}

interface GuestyTokenizationV3SharedInitialValues {
  street?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: GuestyTokenizationV3CountryOption;
}

export interface GuestyTokenizationV3CardInitialValues
  extends GuestyTokenizationV3SharedInitialValues {
  nameOnCard?: string;
  cardHolderId?: string;
  cardNumber?: string;
  expirationDate?: string;
  csc?: string;
  accountHolderName?: never;
  routingNumber?: never;
  accountNumber?: never;
  accountType?: never;
  entityType?: never;
}

export interface GuestyTokenizationV3AchInitialValues
  extends GuestyTokenizationV3SharedInitialValues {
  accountHolderName?: string;
  routingNumber?: string;
  accountNumber?: string;
  accountType?: '1' | '2';
  entityType?: '0' | '1';
  nameOnCard?: never;
  cardHolderId?: never;
  cardNumber?: never;
  expirationDate?: never;
  csc?: never;
}

export type GuestyTokenizationV3SelectorPaymentMethod =
  | 'card'
  | 'apple-pay'
  | 'google-pay';

export interface GuestyTokenizationV3GooglePayConfig {
  environment: 'TEST' | 'PRODUCTION';
  gateway: string;
  gatewayMerchantId: string;
  merchantId?: string;
}

export interface GuestyTokenizationV3CardRenderOptions
  extends GuestyTokenizationV3BaseRenderOptions {
  paymentMethod?: 'card';
  initialValues?: GuestyTokenizationV3CardInitialValues;
  applePayEnabled?: boolean;
  appleMerchantId?: string;
  googlePayEnabled?: boolean;
  googlePayConfig?: GuestyTokenizationV3GooglePayConfig;
  onPaymentMethodChange?: (
    method: GuestyTokenizationV3SelectorPaymentMethod
  ) => void;
}

export interface GuestyTokenizationV3AchRenderOptions
  extends GuestyTokenizationV3BaseRenderOptions {
  paymentMethod: 'ach';
  initialValues?: GuestyTokenizationV3AchInitialValues;
  applePayEnabled?: never;
  appleMerchantId?: never;
  googlePayEnabled?: never;
  googlePayConfig?: never;
  onPaymentMethodChange?: never;
}

export type GuestyTokenizationV3RenderOptions =
  | GuestyTokenizationV3CardRenderOptions
  | GuestyTokenizationV3AchRenderOptions;

export interface GuestyTokenizationV2ApiV2SubmitPayload {
  amount: number;
  currency: string;
  apiVersion: 'v2';
}

type ReservationOrQuote =
  | {
      reservationId: string;
      quoteId?: never;
      guest?: never;
    }
  | {
      quoteId: string;
      guest: {
        firstName: string;
        lastName: string;
        email?: string;
        phone?: string;
      };
      reservationId?: never;
    };

export type GuestyTokenizationV2ApiV3SubmitPayload = {
  listingId: string;
  amount: number;
  currency: string;
  apiVersion?: 'v3';
} & ReservationOrQuote;

export type GuestyTokenizationV2SubmitPayload =
  | GuestyTokenizationV2ApiV2SubmitPayload
  | GuestyTokenizationV2ApiV3SubmitPayload;

export interface GuestyTokenizationV3SubmitGuest {
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
}

interface GuestyTokenizationV3SubmitPayloadBase {
  amount: number;
  currency: string;
  method?: 'verify' | 'verify_no_3ds';
}

export interface GuestyTokenizationV3LegacySubmitPayload
  extends GuestyTokenizationV3SubmitPayloadBase {
  apiVersion: 'v2';
  listingId?: never;
  reservationId?: never;
  quoteId?: never;
  guest?: never;
}

export interface GuestyTokenizationV3InstantChargeSubmitPayload
  extends GuestyTokenizationV3SubmitPayloadBase {
  listingId: string;
  reservationId: string;
  quoteId?: never;
  guest?: never;
  apiVersion?: 'v3';
}

export interface GuestyTokenizationV3QuoteSubmitPayload
  extends GuestyTokenizationV3SubmitPayloadBase {
  listingId: string;
  quoteId: string;
  guest: GuestyTokenizationV3SubmitGuest;
  reservationId?: never;
  apiVersion?: 'v3';
}

export type GuestyTokenizationV3CardSubmitPayload =
  | GuestyTokenizationV3LegacySubmitPayload
  | GuestyTokenizationV3InstantChargeSubmitPayload
  | GuestyTokenizationV3QuoteSubmitPayload;

export type GuestyTokenizationV3SubmitPayload =
  GuestyTokenizationV3CardSubmitPayload;

export interface PaymentMethod {
  _id: string;
}

export interface ApplePayWalletTokenHeader {
  ephemeralPublicKey: string;
  publicKeyHash: string;
  transactionId: string;
}

export interface ApplePayWalletToken {
  type: 'APPLE_PAY';
  token: {
    version: string;
    data: string;
    signature: string;
    header: ApplePayWalletTokenHeader;
  };
}

export interface GuestyTokenizationV3ApplePayMountOptions {
  containerId: string;
  country: string;
  currency: string;
  total: {
    label: string;
    amount: string | number;
    type?: 'final' | 'pending';
  };
  onSubmit: (payload: {
    walletToken: ApplePayWalletToken;
  }) =>
    | void
    | boolean
    | { success?: boolean }
    | Promise<void | boolean | { success?: boolean }>;
  onCancel?: () => void;
  onError?: (error: unknown) => void;
  locale?: string;
  buttonStyle?: Record<string, string>;
  buttonType?: string;
  buttonTheme?: 'black' | 'white' | 'white-outline';
  disabled?: boolean;
  onBeforeStart?: () => boolean | void;
  initiativeContext?: string;
}

export type GuestyTokenizationV3ApplePayMountResult =
  | { available: false }
  | {
      available: true;
      unmount: () => void;
      update: (options?: {
        country?: string;
        currency?: string;
        total?: GuestyTokenizationV3ApplePayMountOptions['total'];
        disabled?: boolean;
      }) => void;
    };

export interface GooglePayWalletToken {
  type: 'GOOGLE_PAY';
  token: {
    type?: string;
    description?: string;
    info?: Record<string, unknown>;
    tokenizationData: {
      type: string;
      token: string;
    };
  };
}

export interface GuestyTokenizationV3GooglePayButtonOptions {
  buttonColor?: 'default' | 'black' | 'white';
  buttonType?: string;
  buttonSizeMode?: 'static' | 'fill';
  buttonRadius?: number;
}

export interface GuestyTokenizationV3GooglePayMountOptions {
  containerId: string;
  country?: string;
  currency: string;
  total: {
    label: string;
    amount: string | number;
  };
  onSubmit: (payload: {
    walletToken: GooglePayWalletToken;
  }) => void | Promise<void>;
  onCancel?: () => void;
  onError?: (error: unknown) => void;
  locale?: string;
  buttonOptions?: GuestyTokenizationV3GooglePayButtonOptions;
  disabled?: boolean;
  onBeforeStart?: () => boolean | void;
}

export type GuestyTokenizationV3GooglePayMountResult =
  | { available: false }
  | {
      available: true;
      unmount: () => void;
      update: (options?: {
        country?: string;
        currency?: string;
        total?: GuestyTokenizationV3GooglePayMountOptions['total'];
        disabled?: boolean;
        locale?: string;
        buttonOptions?: GuestyTokenizationV3GooglePayButtonOptions;
      }) => void;
    };

export interface GuestyTokenizationV1Namespace {
  render: (options: GuestyTokenizationV1RenderOptions) => Promise<void>;
  destroy: () => Promise<void>;
  submit: () => Promise<PaymentMethod>;
  validate: () => void;
}

export interface GuestyTokenizationV2Namespace {
  render: (options: GuestyTokenizationV2RenderOptions) => Promise<void>;
  destroy: () => Promise<void>;
  submit: (
    payload: GuestyTokenizationV2SubmitPayload
  ) => Promise<PaymentMethod>;
  validate: () => void;
}

export interface GuestyTokenizationHandle3DSChallengeOptions {
  /** Opaque challenge payload returned by the Guesty backend. */
  threeDSChallenge: Record<string, unknown>;
}

export interface GuestyTokenizationV3ApplePayNamespace {
  isAvailable: () => Promise<boolean>;
  mount: (
    options: GuestyTokenizationV3ApplePayMountOptions
  ) => Promise<GuestyTokenizationV3ApplePayMountResult>;
}

export interface GuestyTokenizationV3GooglePayNamespace {
  isAvailable: () => Promise<boolean>;
  mount: (
    options: GuestyTokenizationV3GooglePayMountOptions
  ) => Promise<GuestyTokenizationV3GooglePayMountResult>;
}

export interface GuestyTokenizationV3Namespace {
  render: (options: GuestyTokenizationV3RenderOptions) => Promise<void>;
  destroy: () => void;
  submit: (
    payload?: GuestyTokenizationV3SubmitPayload | Record<string, never>
  ) => Promise<PaymentMethod>;
  validate: () => void;
  handle3DSChallenge: (
    options: GuestyTokenizationHandle3DSChallengeOptions
  ) => Promise<Record<string, unknown>>;
  getSelectedPaymentMethod: () => GuestyTokenizationV3SelectorPaymentMethod;
  applePay: GuestyTokenizationV3ApplePayNamespace;
  googlePay: GuestyTokenizationV3GooglePayNamespace;
}

export interface LoadScriptOptions {
  sandbox?: boolean;
  version?: 'v1' | 'v2' | 'v3';
  preloadApplePay?: boolean;
  preloadGooglePay?: boolean;
}

type NamespaceBasedOnVersion<T extends LoadScriptOptions['version']> =
  T extends 'v1'
    ? GuestyTokenizationV1Namespace
    : T extends 'v2'
    ? GuestyTokenizationV2Namespace
    : T extends 'v3'
    ? GuestyTokenizationV3Namespace
    : never;

export function loadScript<T extends 'v1' | 'v2' | 'v3'>(
  options: LoadScriptOptions & { version: T }
): Promise<NamespaceBasedOnVersion<T> | null>;
export function loadScript(
  options?: Omit<LoadScriptOptions, 'version'> & { version?: undefined }
): Promise<GuestyTokenizationV1Namespace | null>;
export function loadScript<T extends LoadScriptOptions['version']>(
  options?: LoadScriptOptions & { version?: T }
): Promise<NamespaceBasedOnVersion<T> | GuestyTokenizationV1Namespace | null>;

declare global {
  interface Window {
    guestyTokenization?:
      | GuestyTokenizationV1Namespace
      | GuestyTokenizationV2Namespace
      | GuestyTokenizationV3Namespace
      | null;
  }
}
