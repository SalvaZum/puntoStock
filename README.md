<div align="center">
  <img src="public/puntoStockLogo.svg" alt="Logo de Punto Stock" width="110" />

  # Punto Stock

  **Tu negocio, en orden y a la vista.**

  Sistema web de stock y ventas para comercios: cargá mercadería, registrá ventas y sabé cuánta plata entró, sin papeles ni planillas.
</div>

---

## Funciones

**Inicio**
- Carga de productos con nombre, código de barras, precio y stock. Si no se ingresa un código, se genera uno.
- Escaneo de códigos con la cámara. Al cargar un producto, busca el nombre en Open Food Facts y Open Products Facts.
- Venta con carrito: búsqueda por nombre o código, cantidades y total.
- Pago en efectivo (con cálculo del vuelto), transferencia o tarjeta.

**Productos**
- Lista con búsqueda, escaneo, orden por columna y paginación.
- Sumar o quitar stock y eliminar productos.
- Total de productos, valor del stock y aviso de stock bajo (5 unidades o menos).

**Movimientos**
- Historial de entradas, ventas y eliminaciones, con filtro por fecha y tipo.
- Total vendido en el día elegido, con detalle de efectivo y transferencia.

**Cuentas**
- Ingreso con email y contraseña. Los datos de cada usuario se guardan por separado.

## Tecnologías

| Área | Herramientas |
|---|---|
| Interfaz | React 19, TypeScript, Tailwind CSS 4 |
| Estado | Redux Toolkit, React Redux |
| Rutas | React Router 7 |
| Datos e ingreso | Firebase (Firestore y Authentication) |
| Escáner | barcode-detector |
| Animaciones y avisos | GSAP, Sonner |
| Desarrollo | Vite 8, React Compiler, ESLint |

## Instalación

Necesitás [Node.js](https://nodejs.org) 24.12 o superior (lo pide la versión de Firebase que usa el proyecto) y Git.

```bash
git clone https://github.com/SalvaZum/puntoStock.git
cd puntoStock
npm install
npm run dev
```

Abrí la dirección que aparece en la terminal, normalmente `http://localhost:5173`.

Para entrar necesitás un usuario: la app no tiene registro, así que las cuentas se crean desde la consola de Firebase.

### Comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` | Inicia el proyecto en modo desarrollo |
| `npm run build` | Revisa los tipos y genera la versión final en `dist/` |
| `npm run preview` | Muestra en tu computadora la versión generada |
| `npm run lint` | Revisa el código con ESLint |

## Configurar Firebase

El proyecto ya apunta a una base de Firebase. Para usar otra, por ejemplo una de pruebas:

1. Creá un proyecto en la [consola de Firebase](https://console.firebase.google.com).
2. En **Authentication**, activá el ingreso con email y contraseña, y creá un usuario.
3. Creá una base de datos en **Firestore**.
4. Reemplazá `firebaseConfig` en `src/services/firebase.ts` por los datos de tu proyecto.
5. Configurá las reglas de Firestore para que cada usuario acceda solo a sus datos:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

### Cómo se guardan los datos

```
users/{uid}/products/{código}   nombre, código, precio y stock
users/{uid}/moves/{id}          tipo, producto, cantidad, precio, pago y fecha
```

## Estructura

```
public/           logo
src/
├── animations/   animaciones del ingreso
├── assets/       íconos
├── components/   formularios, listas, carrito, escáner y navegación
├── hooks/        lógica de productos, ventas, filtros y paginación
├── pages/        Login, Dashboard, Inicio, Productos y Movimientos
├── services/     conexión con Firebase
├── store/        estado global: slices y thunks
├── utils/        formato de fechas, formularios y movimientos
└── types.ts      tipos compartidos
```

### Cómo se registra una venta

1. `useHandleSaleOfProduct` revisa el carrito, el stock y el método de pago.
2. El thunk `sellCart` llama a `sellCartInDB`.
3. `sellCartInDB` descuenta el stock y guarda los movimientos en una sola transacción: se guarda la venta completa o no se guarda nada.
4. Los slices de productos y movimientos actualizan la pantalla.

## A tener en cuenta

- El escáner necesita permiso para usar la cámara y funciona solo en `localhost` o en sitios con HTTPS.
- Para vender hace falta conexión a internet.

## Contacto

Desarrollado por **Punto Norte**, agencia de marketing digital.

- Web: [puntonorte.company](https://puntonorte.company)
- Instagram: [@puntonorte.mkt](https://www.instagram.com/puntonorte.mkt/)
- Email: puntonorte.mkt@gmail.com
