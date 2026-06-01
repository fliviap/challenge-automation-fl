# Challenge Automation - FL

## Descripción

Proyecto de automatización desarrollado con Playwright y TypeScript para validar flujos API y Web solicitados en el challenge técnico.

El framework fue estructurado utilizando utilidades reutilizables, manejo de ambientes, lectura de datos externos y separación de responsabilidades para facilitar mantenibilidad y escalabilidad.

---

# Tecnologías utilizadas

* Playwright
* TypeScript
* Node.js
* dotenv
* crypto-js
* xlsx

---

# Estructura del proyecto

```bash
challenge-automation-flp/
│
├── tests/
│   ├── api/
│   │   └── pokemon.spec.ts
│   │   └── pokemon.data.xlsx
│   │
│   └── web/
│       ├── search_cars.spec.ts
│       ├── booking_car.spec.ts
│       └── payment_cars.spec.ts
│
├── utils/
│   ├── carsHelper.ts
│   ├── env.ts
│   ├── excelReader.ts
│   ├── hash.ts
│   └── logger.ts
│
│
├── playwright.config.ts
├── .env.qa
├── .env.cert
├── package.json
└── README.md
```

---

# Configuración de ambientes

El proyecto utiliza variables de entorno mediante archivos:

* `.env.qa`
* `.env.cert`

La selección del ambiente se realiza mediante `NODE_ENV`.

Ejemplo:

```bash
npm run test:qa
npm run test:cert
```

---

# Seguridad

Las claves secretas no son expuestas directamente en código.

Antes de cada ejecución se realiza:

* lectura desde variables de entorno
* encriptación SHA256
* logging del hash generado

---

# Ejecución de pruebas

## Instalar dependencias

```bash
npm install
```

---

## Ejecutar pruebas QA

```bash
npm run test:qa
```

---

## Ejecutar pruebas CERT

```bash
npm run test:cert
```

---

## Ejecutar reporte HTML

```bash
npm run report
```

---

# Escenarios automatizados

## API Testing

### Pokemon API

* Lectura de datos desde Excel
* Validación por ID y Name
* Validación de status code
* Validación de response time
* Validación de abilities
* Logging de fecha/hora de ejecución

---

## Web Testing

### Flujo 1 - Search Cars

* Navegación Home
* Selección Cars
* Destino
* Fechas
* Búsqueda
* Validación de resultados

### Flujo 2 - Booking Cars

* Selección de vehículo
* Llenado de formulario
* Confirmación de reserva

### Flujo 3 - Payment Cars

* Flujo de pago Stripe
* Integración de tarjeta de prueba

---

# Buenas prácticas implementadas

* Reutilización de helpers
* Separación de responsabilidades
* Manejo de ambientes
* Data Driven Testing
* Modularización
* Logging centralizado
* Validaciones funcionales
* Validaciones de performance

---

# Notas

El sitio de pruebas utilizado presenta ciertos comportamientos dinámicos e intermitencias durante el flujo de pago, por lo que el flujo fue desacoplado y modularizado para facilitar estabilidad y mantenibilidad de las pruebas.
