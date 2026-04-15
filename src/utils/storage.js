/**
 * @fileoverview Storage Utility
 * Funciones para persistir y recuperar historial de operaciones en localStorage.
 */

const STORAGE_KEY = 'calculator_history';

/**
 * Guarda el historial de operaciones en localStorage.
 * @param {OperationRecord[]} history - Array de registros de operaciones.
 * @returns {void}
 */
export function saveHistory(history) {
  if (!history || !Array.isArray(history)) {
    return;
  }
  
  try {
    const json = JSON.stringify(history);
    localStorage.setItem(STORAGE_KEY, json);
  } catch (error) {
    console.error('Error saving history to localStorage:', error);
  }
}

/**
 * Carga el historial de operaciones desde localStorage.
 * @returns {OperationRecord[]} Array de registros de operaciones.
 */
export function loadHistory() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    
    if (!data) {
      return [];
    }
    
    const parsed = JSON.parse(data);
    
    // Validate it's an array
    if (!Array.isArray(parsed)) {
      return [];
    }
    
    return parsed;
  } catch (error) {
    // Handle corrupted data gracefully
    return [];
  }
}

export default {
  saveHistory,
  loadHistory
};

