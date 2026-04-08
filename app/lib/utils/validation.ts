// ==========================================
// VALIDATION UTILS
// ==========================================

export const validateEmail = (email: string): boolean => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const normalizeEmail = (email: string): string => {
  return email.trim().toLowerCase();
};

export const validatePassword = (password: string): {
  valid: boolean;
  errors: string[];
} => {
  const errors: string[] = [];

  if (password.length < 8) {
    errors.push("Le mot de passe doit contenir au moins 8 caractères");
  }
  if (!/[A-Z]/.test(password)) {
    errors.push("Le mot de passe doit contenir une majuscule");
  }
  if (!/[a-z]/.test(password)) {
    errors.push("Le mot de passe doit contenir une minuscule");
  }
  if (!/[0-9]/.test(password)) {
    errors.push("Le mot de passe doit contenir un chiffre");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

export const validatePhone = (phone: string): boolean => {
  const re = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
  return re.test(phone);
};

export const validateZipCode = (zipCode: string): boolean => {
  return /^[0-9]{5}$/.test(zipCode);
};

export const validateProductName = (name: string): boolean => {
  return name.length >= 3 && name.length <= 255;
};

export const validateQuantity = (quantity: number): boolean => {
  return Number.isInteger(quantity) && quantity > 0 && quantity <= 999;
};

export const validatePrice = (price: number): boolean => {
  return price > 0 && !isNaN(price);
};

export const sanitizeString = (str: string): string => {
  return str.trim().replace(/</g, "&lt;").replace(/>/g, "&gt;");
};

export const validateSKU = (sku: string): boolean => {
  // SKU format: uppercase letters and numbers, 5-20 chars
  return /^[A-Z0-9\-]{5,20}$/.test(sku);
};

export const validateRating = (rating: number): boolean => {
  return Number.isInteger(rating) && rating >= 1 && rating <= 5;
};
