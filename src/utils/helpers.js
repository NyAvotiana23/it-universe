/**
 * Smoothly scroll to a section by its ID.
 * @param {string} sectionId - The id of the element (without #)
 */
export function scrollToSection(sectionId) {
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/**
 * Generate a QR code URL from a link using a free QR API.
 * @param {string} link - The URL to encode
 * @param {number} size  - Pixel size (default 150)
 */
export function getQrCodeUrl(link, size = 150) {
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(link)}`;
}

/**
 * Clamp a number between min and max.
 */
export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}