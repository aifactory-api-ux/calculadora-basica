# Calculadora Básica Web

## Visión General

Proyecto de calculadora web básica implementada como aplicación monolítica simple con tecnologías web estándar. El objetivo es crear una herramienta funcional y minimalista sin dependencias externas complejas.

## Stack Tecnológico

- **Frontend**: HTML5 para estructura, CSS3 para estilos, JavaScript ES6 para lógica
- **Control de Versiones**: Git con hosting en GitHub
- **Despliegue**: GitHub Pages para hosting estático

## Características

- Operaciones de suma y resta
- Interfaz minima y funcional
- Persistencia de historial en localStorage
- Validación de entradas numéricas
- Diseño responsivo

## Estructura del Proyecto

```
calculadora-basica-web/
├── .gitignore
├── .env.example
├── README.md
├── docker-compose.yml
├── run.sh
└── src/
    ├── index.html
    ├── styles.css
    ├── main.js
    ├── components/
    │   ├── Calculator.js
    │   ├── History.js
    │   └── ErrorDisplay.js
    ├── state/
    │   └── useCalculator.js
    ├── utils/
    │   ├── validation.js
    │   ├── operations.js
    │   └── storage.js
    └── models/
        ├── OperationRecord.js
        ├── OperationInput.js
        └── ValidationResult.js
```

## Desarrollo Local

### Requisitos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Git instalado
- Docker y Docker Compose (opcional, para contenedores)

### Ejecución Directa (Navegador)


1. Clonar el repositorio:
```bash
git clone <repo-url>
cd calculadora-basica-web
```

2. Abrir `src/index.html` directamente en el navegador, o usar un servidor estático:
```bash
# Python 3
python -m http.server 8080

# Node.js
npx serve src
```

3. Acceder a `http://localhost:8080`

### Ejecución con Docker

```bash
./run.sh
```


Esto iniciara automaticamente los contenedores necesarios.


## Variables de Entorno

| Nombre | Descripcion | Valor Predeterminado |
|--------|------------|---------------------|
| PUBLIC_URL | URL base para recursos estaticos | /calculadora-basica-web/ |
| NODE_ENV | Entorno de desarrollo o produccion | production |

## Despliegue en GitHub Pages

1. Habilitar GitHub Pages en la configuracion del repositorio
2. Establecer la carpeta `src/` como fuente
3. La aplicacion estara disponible en `<username>.github.io/<repo>/`

## Uso de la Calculadora

1. Ingresar el primer numero en el campo correspondente
2. Ingresar el segundo numero
3. Seleccionar operacion: Sumar o Restar
4. Hacer clic en "Calcular" para ver el resultado
5. El historial de operaciones se guarda automaticamente

## Arquitectura

Arquitectura monolítica con separación conceptual MVC:

- **Modelo**: OperationRecord, OperationInput, ValidationResult
- **Vista**: Calculator, History, ErrorDisplay (componentes HTML/CSS)
- **Controlador**: useCalculator hook (lógica JavaScript)

## Licencia

MIT
