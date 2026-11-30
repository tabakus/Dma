/**
 * Контракт форм заявки и отзыва: общий для браузерных форм (src/components/forms)
 * и серверного обработчика (server/application). Изменения здесь затрагивают обе стороны.
 * Обе формы отправляются на один адрес; вид формы — поле form_kind (application | review).
 */

/** Без завершающего слэша: так маршрут называет Cloudflare Pages (functions/api/application.ts). */
export const APPLICATION_ENDPOINT = '/api/application';

/** Имена полей формы (атрибут name). */
export const FIELD = {
  name: 'name',
  email: 'email',
  phone: 'phone',
  message: 'message',
  consent: 'consent',
  productType: 'product_type',
  productSlug: 'product_slug',
  /** Уникальный id попытки отправки (генерирует скрипт формы) — защита от повторной отправки. */
  submissionId: 'submission_id',
  /** Honeypot: скрытое поле, которое человек не заполняет. */
  honeypot: 'website',
  /** Вид формы: application (заявка, по умолчанию) или review (отзыв). */
  formKind: 'form_kind',
  /** Отзыв: согласие на публикацию на сайте с указанной подписью. */
  publishConsent: 'publish_consent',
} as const;

export const FORM_KINDS = ['application', 'review'] as const;
export type FormKind = (typeof FORM_KINDS)[number];

/** Куда переходит форма без JavaScript после ответа сервера. */
export const RESULT_PAGES: Record<FormKind, { success: string; error: string }> = {
  application: { success: '/anfrage/danke/', error: '/anfrage/fehler/' },
  review: { success: '/otzyv/danke/', error: '/otzyv/fehler/' },
};

export const PRODUCT_TYPES = ['course', 'seminar'] as const;
export type ProductType = (typeof PRODUCT_TYPES)[number];

/** Ограничения длины — одинаковые для браузера (maxlength) и сервера. */
export const LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 254,
  phoneMax: 40,
  messageMax: 2000,
  /** Отзыв: подпись на сайте (например, «Анна К.») и минимальная длина текста. */
  displayNameMax: 60,
  reviewMin: 20,
  slugMax: 120,
  /** Максимальный размер тела запроса в байтах. */
  bodyMaxBytes: 16 * 1024,
} as const;

/** Коды ошибок, которые сервер возвращает браузеру. Тексты для людей — в src/data/site.yaml. */
export const ERROR_CODES = [
  'method_not_allowed',
  'forbidden_origin',
  'unsupported_content_type',
  'payload_too_large',
  'invalid_fields',
  'unknown_product',
  'rate_limited',
  'not_configured',
  'delivery_failed',
] as const;
export type ErrorCode = (typeof ERROR_CODES)[number];

/** Коды ошибок отдельных полей. */
export type FieldErrorCode = 'required' | 'too_short' | 'too_long' | 'invalid';

export type ApplicationResponse =
  | { ok: true }
  | { ok: false; error: ErrorCode; fields?: Partial<Record<string, FieldErrorCode>> };

/** Публичный список опубликованных продуктов, который генерирует сборка (src/pages/products.json.ts). */
export const PRODUCT_CATALOG_PATH = '/products.json';
export interface CatalogEntry {
  type: ProductType;
  slug: string;
  title: string;
}
