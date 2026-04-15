/**
 * @fileoverview Application Entry Point
 * Punto de entrada principal de la aplicación Calculadora Básica.
 * Monta los componentes y inicializa la aplicación.
 */

import { Calculator } from './components/Calculator.js';
import { History } from './components/History.js';
import { ErrorDisplay } from './components/ErrorDisplay.js';
import { useCalculator } from './state/useCalculator.js';

/**
 * Inicializa y monta la aplicación en el DOM.
 */
function initApp() {
  // Crear contenedor principal de la aplicación
  const appContainer = document.createElement('div');
  appContainer.className = 'calculator-app';
  appContainer.id = 'app';

  // Insertar el contenedor en el body del documento
  document.body.appendChild(appContainer);

  // Obtener referencia al contenedor
  const container = document.getElementById('app');

  if (!container) {
    console.error('No se pudo encontrar el contenedor de la aplicación');
    return;
  }

  // Inicializar el hook de la calculadora
  const calculator = useCalculator();

  // Función para renderizar la aplicación completa
  function render() {
    const state = calculator.getState();

    // Limpiar el contenedor
    container.innerHTML = '';

    // Crear estructura de la aplicación
    const appWrapper = document.createElement('div');
    appWrapper.className = 'app-wrapper';

    // Título de la aplicación
    const title = document.createElement('h1');
    title.className = 'app-title';
    title.textContent = 'Calculadora Básica';

    // Contenedor principal
    const mainContent = document.createElement('div');
    mainContent.className = 'main-content';

    // Sección de la calculadora
    const calculatorSection = document.createElement('div');
    calculatorSection.className = 'calculator-section';

    // Renderizar componente de errores
    const errorDisplay = ErrorDisplay({ error: state.error });
    calculatorSection.appendChild(errorDisplay);

    // Renderizar componente de calculadora
    const calculatorComponent = Calculator({
      onResult: (record) => {
        // Callback cuando se obtiene un resultado
        console.log('Resultado:', record);
      },
      onError: (errorMsg) => {
        // Callback cuando ocurre un error
        console.error('Error:', errorMsg);
      }
    });
    calculatorSection.appendChild(calculatorComponent);

    // Sección del historial
    const historySection = document.createElement('div');
    historySection.className = 'history-section';

    const historyTitle = document.createElement('h2');
    historyTitle.className = 'history-title';
    historyTitle.textContent = 'Historial de Operaciones';
    historySection.appendChild(historyTitle);

    // Renderizar componente de historial
    const historyComponent = History({ history: state.history });
    historySection.appendChild(historyComponent);

    // Ensamblar el contenido principal
    mainContent.appendChild(calculatorSection);
    mainContent.appendChild(historySection);

    // Ensamblar la aplicación completa
    appWrapper.appendChild(title);
    appWrapper.appendChild(mainContent);

    container.appendChild(appWrapper);
  }

  // Suscribirse a cambios de estado para re-renderizar
  calculator.subscribe(() => {
    render();
  });

  // Render inicial
  render();
}

// Iniciar la aplicación cuando el DOM esté listo
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  // El DOM ya está cargado
  initApp();
}

export default initApp;
