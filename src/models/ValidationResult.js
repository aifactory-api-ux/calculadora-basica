export const ValidationResult = {};

/**
 * @fileoverview ValidationResult Model
 * Modelo de resultado de validación con manejo de errores.
 */

/**
 * Crea una instancia de ValidationResult con el resultado de una validación.
 * @param {Object} params - Parámetros de entrada
 * @param {boolean} params.valid - Indica si la entrada es válida
 * @param {string|null} params.error - Mensaje de error si la entrada no es válida, null si es válida
 * @returns {Object} Objeto con propiedades valid y error
 */
export const ValidationResult = {
  /**
   * Crea y valida un ValidationResult
   * @param {Object} input - Datos de entrada
   * @returns {Object} Resultado de validación con valid y error
   */
  create(input) {
    const { valid, error } = input || {};

    // Verificar que valid esté definido
    if (valid === undefined || valid === null) {
      return {
        valid: false,
        error: 'Missing required field: valid'
      };
    }

    // Si valid es true, el error debe ser null
    // Si se proporciona un error pero valid es true, lo convertimos a null
    if (valid === true) {
      return {
        valid: true,
        error: null
      };
    }

    // Si valid es false, necesitamos un mensaje de error
    // Si no se proporciona error o está vacío, asignamos un mensaje por defecto
    if (valid === false) {
      const errorMessage = error && error.trim() ? error : 'Invalid number';
      return {
        valid: false,
        error: errorMessage
      };
    }

    // Para cualquier otro caso (não boolean), retornar como inválido
    return {
      valid: false,
      error: 'Invalid number'
    };
  }
};

export default ValidationResult;
