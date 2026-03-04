import validator from 'validator';

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

/**
 * Validate article text input
 */
export function validateArticleText(text: string): ValidationResult {
  // Check if text exists
  if (!text || typeof text !== 'string') {
    return { isValid: false, error: 'Article text is required' };
  }

  // Trim whitespace
  const trimmedText = text.trim();

  // Check minimum length
  if (trimmedText.length < 50) {
    return { isValid: false, error: 'Article text must be at least 50 characters' };
  }

  // Check maximum length
  if (trimmedText.length > 10000) {
    return { isValid: false, error: 'Article text must not exceed 10,000 characters' };
  }

  // Sanitize input - remove potential XSS attacks
  const sanitizedText = validator.escape(trimmedText);
  
  return { isValid: true };
}

/**
 * Sanitize article text to prevent injection attacks
 */
export function sanitizeArticleText(text: string): string {
  if (!text) return '';
  
  // Remove any HTML tags and escape special characters
  const cleaned = validator.stripLow(text.trim());
  
  return cleaned;
}

/**
 * Validate OpenAI response structure
 */
export function validateOpenAIResponse(response: any): ValidationResult {
  const requiredFields = [
    'classification',
    'misinformation_probability',
    'confidence',
    'summary',
    'key_claims',
    'manipulative_language_detected',
    'logical_fallacies',
    'bias_analysis',
    'explanation',
    'ui_verdict'
  ];

  for (const field of requiredFields) {
    if (!(field in response)) {
      return { 
        isValid: false, 
        error: `Missing required field: ${field}` 
      };
    }
  }

  // Validate classification
  const validClassifications = ['Reliable', 'Misleading', 'Fake'];
  if (!validClassifications.includes(response.classification)) {
    return { 
      isValid: false, 
      error: 'Invalid classification value' 
    };
  }

  // Validate probability and confidence (0-100)
  if (
    typeof response.misinformation_probability !== 'number' ||
    response.misinformation_probability < 0 ||
    response.misinformation_probability > 100
  ) {
    return { 
      isValid: false, 
      error: 'Invalid misinformation_probability value' 
    };
  }

  if (
    typeof response.confidence !== 'number' ||
    response.confidence < 0 ||
    response.confidence > 100
  ) {
    return { 
      isValid: false, 
      error: 'Invalid confidence value' 
    };
  }

  // Validate arrays
  if (!Array.isArray(response.key_claims)) {
    return { isValid: false, error: 'key_claims must be an array' };
  }

  if (!Array.isArray(response.manipulative_language_detected)) {
    return { isValid: false, error: 'manipulative_language_detected must be an array' };
  }

  if (!Array.isArray(response.logical_fallacies)) {
    return { isValid: false, error: 'logical_fallacies must be an array' };
  }

  return { isValid: true };
}
