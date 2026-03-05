/**
 * WhatsApp click-to-chat utility functions
 * Generates properly formatted WhatsApp URLs with prefilled messages
 */

/**
 * Creates a WhatsApp click-to-chat URL with prefilled message
 * @param phoneNumber - WhatsApp phone number (digits only, no + or spaces)
 * @param message - Message to prefill (will be URL-encoded)
 * @returns Complete WhatsApp URL
 */
export function createWhatsAppLink(phoneNumber: string, message: string): string {
  // Clean phone number (remove any non-digit characters)
  const cleanPhone = phoneNumber.replace(/\D/g, '');
  
  // URL-encode the message
  const encodedMessage = encodeURIComponent(message);
  
  // Build and return the URL
  return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
}

/**
 * Validates phone number format for WhatsApp
 * @param phone - Phone number to validate
 * @returns true if valid international format (digits only, 10-15 digits)
 */
export function isValidWhatsAppPhone(phone: string): boolean {
  const clean = phone.replace(/\D/g, '');
  return /^\d{10,15}$/.test(clean);
}

/**
 * Cleans phone number by removing all non-digit characters
 * @param phone - Phone number to clean
 * @returns Cleaned phone number (digits only)
 */
export function cleanPhoneNumber(phone: string): string {
  return phone.replace(/\D/g, '');
}

/**
 * Creates a WhatsApp click-to-chat URL for a specific service
 * @param phoneNumber - WhatsApp phone number
 * @param serviceName - Name of the service
 * @param defaultMessage - Default message template
 * @returns Complete WhatsApp URL with service-specific message
 */
export function createServiceWhatsAppLink(
  phoneNumber: string,
  serviceName: string,
  defaultMessage: string
): string {
  const message = defaultMessage.replace(/{service}/g, serviceName);
  return createWhatsAppLink(phoneNumber, message);
}

/**
 * Opens WhatsApp link in a new tab
 * @param url - WhatsApp URL to open
 */
export function openWhatsApp(url: string): void {
  window.open(url, '_blank', 'noopener,noreferrer');
}
