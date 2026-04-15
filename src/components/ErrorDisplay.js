/**
 * @fileoverview ErrorDisplay Component
 * Componente para mostrar mensajes de error al usuario.
 */

/**
 * Componente que renderiza un mensaje de error cuando existe.
 * @param {Object} props - Props del componente
 * @param {string|null} props.error - Mensaje de error a mostrar
 * @returns {HTMLElement|null} Elemento de error o null si no hay error
 */
export function ErrorDisplay({ error }) {
  // Si no hay error, no renderizar nada
  if (!error) {
    return null;
  }

  // Crear contenedor de error
  const container = document.createElement('div');
  container.className = 'error-display';
  container.setAttribute('role', 'alert');
  container.setAttribute('aria-live', 'polite');

  // Icono de error
  const icon = document.createElement('span');
  icon.className = 'error-icon';
  icon.textContent = '⚠️';

  // Mensaje de error
  const message = document.createElement('span');
  message.className = 'error-message';
  message.textContent = error;

  // Ensamblar el componente
  container.appendChild(icon);
  container.appendChild(message);

  return container;
}

export default ErrorDisplay;
