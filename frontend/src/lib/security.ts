/**
 * Security utilities for input validation and sanitization
 */

/**
 * Checks if input contains potentially malicious XSS patterns
 */
export function containsSuspiciousPatterns(input: string): boolean {
  const suspiciousPatterns = [
    /<script/i,
    /javascript:/i,
    /onerror=/i,
    /onload=/i,
    /onclick=/i,
    /<iframe/i,
    /eval\(/i,
    /expression\(/i,
    /vbscript:/i,
    /data:text\/html/i,
  ]

  return suspiciousPatterns.some(pattern => pattern.test(input))
}

/**
 * Sanitizes user input by removing/escaping HTML special characters
 */
export function sanitizeInput(input: string): string {
  return input
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;')
    .trim()
}

/**
 * Validates email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email) && email.length <= 254
}

/**
 * Validates name (alphabetic characters, spaces, hyphens only)
 */
export function isValidName(name: string): boolean {
  const nameRegex = /^[a-zA-Zа-яА-ЯёЁ\s\-']+$/
  return nameRegex.test(name) && name.length >= 2 && name.length <= 100
}

/**
 * Validates message length and content
 */
export function isValidMessage(message: string): boolean {
  return (
    message.length >= 10 &&
    message.length <= 5000 &&
    !containsSuspiciousPatterns(message)
  )
}

/**
 * Complete form validation
 */
export function validateContactForm(data: {
  name: string
  email: string
  message: string
}): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  // Check for suspicious patterns in all fields
  if (containsSuspiciousPatterns(data.name)) {
    errors.push('Имя содержит недопустимые символы')
  }

  if (containsSuspiciousPatterns(data.email)) {
    errors.push('Email содержит недопустимые символы')
  }

  if (containsSuspiciousPatterns(data.message)) {
    errors.push('Сообщение содержит недопустимые символы')
  }

  // Validate name
  if (!isValidName(data.name)) {
    errors.push('Имя должно содержать только буквы и быть от 2 до 100 символов')
  }

  // Validate email
  if (!isValidEmail(data.email)) {
    errors.push('Некорректный формат email')
  }

  // Validate message
  if (data.message.length < 10) {
    errors.push('Сообщение должно содержать минимум 10 символов')
  }

  if (data.message.length > 5000) {
    errors.push('Сообщение слишком длинное (максимум 5000 символов)')
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}
