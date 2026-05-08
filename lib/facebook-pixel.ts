function hashEmail(email: string): string {
  // For production, use a proper SHA256 library
  // This is a placeholder - Facebook also accepts un-hashed emails sometimes
  // but hashing is recommended for better data matching
  return email.toLowerCase().trim()
}

/**
 * Declare fbq on window for TypeScript
 */
declare global {
  interface Window {
    fbq?: (...args: any[]) => void
    _fbq?: (...args: any[]) => void
  }
}