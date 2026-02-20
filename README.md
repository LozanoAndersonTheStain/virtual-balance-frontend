# 💰 Virtual Balance Frontend

Frontend de aplicación de billetera virtual construido con **Vue.js 3** + **Tailwind CSS 4** + **Pinia** + **Vue Router**.

## 🚀 Tecnologías

- **Vue.js 3.5.25** - Framework progresivo con Composition API
- **Vite 7.3.1** - Build tool ultrarrápido
- **Tailwind CSS 4.2.0** - Framework de utilidades CSS
- **Pinia 3.0.4** - State management oficial para Vue
- **Vue Router 4.6.4** - Routing oficial  
- **Axios 1.13.5** - Cliente HTTP

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build

# Vista previa de build de producción
npm run preview
```

## 🌐 Backend API

La aplicación se conecta al backend desplegado en:
```
https://virtual-balance-api.onrender.com/api
```

**API Key**: `dev_api_key_12345`

## 📁 Estructura del Proyecto

```
src/
├── assets/          # Recursos estáticos (imágenes, etc.)
├── components/      # Componentes reutilizables
│   ├── BalanceDisplay.vue
│   ├── TransactionList.vue
│   └── WalletCard.vue
├── router/          # Configuración de Vue Router
│   └── index.js
├── services/        # Servicios de API
│   └── api.js
├── store/           # Pinia stores
│   └── wallet.js
├── views/           # Páginas/vistas
│   ├── Dashboard.vue
│   ├── Transactions.vue
│   └── Transfer.vue
├── App.vue          # Componente raíz
├── main.js          # Punto de entrada
└── style.css        # Estilos globales
```

## 🎯 Funcionalidades

### ✅ Registro de Usuario
- Formulario con validación (documento, nombre, email, teléfono)
- Creación automática de billetera virtual

### ✅ Consulta de Saldo
- Login por número de documento
- Visualización de balance en tiempo real
- Información de billetera

### ✅ Recarga de Saldo
- Modal de recarga con validación de monto
- Token de confirmación automático
- Confirmación de recarga pendiente

### ✅ Realizar Pagos
- Validación de saldo disponible
- Resumen de transacción
- Confirmación antes de pagar

### ✅ Historial de Transacciones
- Lista completa de transacciones
- Filtros por tipo y estado
- Visualización de detalles

## 🛠️ Componentes Principales

### `Dashboard.vue`
Pantalla principal con:
- Formulario de registro
- Login por documento
- Visualización de saldo
- Opciones de recarga
- Confirmación de recargas

### `Transactions.vue`
Historial completo:
- Lista de todas las transacciones
- Filtros por tipo (RECHARGE/PAYMENT)
- Filtros por estado (COMPLETED/PENDING/FAILED)

### `Transfer.vue`
Página de pagos:
- Formulario de pago
- Validación de saldo
- Resumen de operación
- Historial de pagos recientes

## 🎨 Componentes Reutilizables

### `BalanceDisplay`
Muestra el saldo con dos variantes:
- `gradient`: Con degradado visual
- `simple`: Diseño minimalista

### `WalletCard`
Tarjeta de información de billetera:
- Balance formateado
- Nombre de usuario
- ID de billetera
- Botón de actualización

### `TransactionList`
Lista de transacciones con:
- Iconos por tipo
- Badges de estado
- Formato de moneda
- Estado vacío configurable

## 📡 API Service

El servicio `src/services/api.js` proporciona:

```javascript
// Endpoints disponibles
healthCheck()           // GET /health
registerUser(data)      // POST /users/register
getBalance(document)    // GET /wallet/balance?document=
rechargeWallet(data)    // POST /wallet/recharge
confirmTransaction(data)// POST /transactions/confirm
makePayment(data)       // POST /transactions/payment
notifyPayment(data)     // POST /notifications/payment
```

## 🗄️ Store (Pinia)

El store `src/store/wallet.js` maneja:

**Estado:**
- `user`: Datos del usuario
- `wallet`: Información de billetera
- `balance`: Saldo actual
- `transactions`: Historial
- `loading`: Estado de carga
- `error`: Mensajes de error

**Getters:**
- `formattedBalance`: Balance con formato COP
- `hasUser`: Usuario autenticado
- `hasWallet`: Billetera creada

**Actions:**
- `registerUser()`: Registrar nuevo usuario
- `checkBalance()`: Consultar saldo
- `rechargeWallet()`: Iniciar recarga
- `confirmTransaction()`: Confirmar recarga
- `makePayment()`: Realizar pago
- `refreshBalance()`: Actualizar datos
- `logout()`: Cerrar sesión

## 🎨 Tailwind CSS 4

Configuración con nueva sintaxis:

```css
@import "tailwindcss";

@theme {
  --color-primary: #667eea;
  --color-primary-dark: #764ba2;
  /* ... más variables */
}
```

## 🔐 Persistencia

La aplicación usa `localStorage` para:
- Documento de usuario (`userDocument`)
- Transacción pendiente (`pendingTransaction`)
- Auto-login al recargar página

## 🚦 Rutas

```
/                → Dashboard (Principal)
/transactions    → Historial completo
/transfer        → Realizar pagos
```

## 📝 Uso

### 1. Registrar Usuario
1. Ir al Dashboard
2. Llenar formulario de registro
3. Sistema crea billetera automáticamente

### 2. Consultar Saldo
1. Ingresar número de documento
2. Click en "Consultar Saldo"

### 3. Recargar Saldo
1. Click en "💰 Recargar Saldo"
2. Ingresar monto
3. Confirmar con token generado

### 4. Hacer Pago
1. Ir a sección "Pagar"
2. Ingresar monto
3. Confirmar transacción

## 🧪 Scripts de Testing

```bash
# Desarrollo
npm run dev        # Puerto 5173

# Producción
npm run build
npm run preview    # Puerto 4173
```

## 📄 Requerimientos

Cumple con todos los requisitos de la prueba técnica:

✅ Registro de usuarios  
✅ Consulta de saldo  
✅ Recarga de billetera  
✅ Confirmación de recargas  
✅ Realizar pagos  
✅ Historial de transacciones  
✅ Notificaciones de pago

## 🔗 Links

- **Backend API**: https://virtual-balance-api.onrender.com
- **Documentación Backend**: Ver README.md del backend
- **Vite**: https://vite.dev
- **Vue.js**: https://vuejs.org
- **Tailwind CSS**: https://tailwindcss.com
- **Pinia**: https://pinia.vuejs.org

## 👨‍💻 Autor

Prueba Técnica - Virtualsoft Integraciones

## 📅 Fecha

Febrero 2026
