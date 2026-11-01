import { MENU_IMAGE_FALLBACKS } from '../data/menuProductImageFallbacks'

/** Site içi statik görsel yolu (örn. /menu-images/bamya-corbasi.webp) — "/9j/..." ile başlayan ham JPEG base64 ile karışmaz */
const SITE_IMAGE_PATH = /^\/[\w\-./]+\.(webp|avif|jpe?g|png)$/i

/**
 * Menü ürünü `image` alanı:
 * - Tam data URL: "data:image/jpeg;base64,..."
 * - Ham base64 (JPEG varsayılan): "iVBORw0KGgo..." → data:image/jpeg;base64,...
 * - Normal URL: http(s)://...
 * - Site içi yol: /menu-images/{dosya}.webp
 */
export function resolveMenuImageSrc(image) {
  if (image == null || typeof image !== 'string') return null
  const t = image.trim()
  if (!t) return null
  if (t.startsWith('data:')) return t
  if (t.startsWith('http://') || t.startsWith('https://')) return t
  if (SITE_IMAGE_PATH.test(t)) return t
  return `data:image/jpeg;base64,${t}`
}

const normName = (s) => String(s ?? '').trim().toLocaleLowerCase('tr-TR')

/** Firestore ürün id'si + adına göre statik yedek görsel (public/menu-images); eşleşmezse undefined */
export function fallbackMenuImageById(productId, productName) {
  const entry = MENU_IMAGE_FALLBACKS[Number(productId)]
  if (!entry || normName(entry.name) !== normName(productName)) return undefined
  return `/menu-images/${entry.file}.webp`
}
