# 📚 Documentación Técnica - Almacén Manager

## 🏗️ Arquitectura de la Aplicación

```
┌─────────────────────────────────────┐
│      FRONTEND - Browser UI          │
│  HTML/CSS/JS Vanilla (sin deps)     │
└────────────┬────────────────────────┘
             │
┌────────────▼────────────────────────┐
│      APLICACIÓN LÓGICA (app.js)     │
│  - Gestión de eventos               │
│  - Flujos de negocio                │
│  - Renderizado de UI                │
└────────────┬────────────────────────┘
             │
┌────────────▼────────────────────────┐
│     BASE DE DATOS (db.js)           │
│  - Operaciones CRUD                 │
│  - Lógica de reportes               │
│  - Cálculos de negocio              │
└────────────┬────────────────────────┘
             │
┌────────────▼────────────────────────┐
│   ALMACENAMIENTO (localStorage)     │
│  - Persistencia local                │
│  - Sincronización automática         │
└─────────────────────────────────────┘
```

## 📁 Estructura de Carpetas

```
gestiondenegocio/
├── index.html                    # Punto de entrada
├── manifest.json                 # Config PWA
├── README.md                     # Documentación usuario
├── INTEGRACION_BARCODE.md       # Guía códigos de barras
├── DOCUMENTACION_TECNICA.md     # Este archivo
│
├── css/
│   └── style.css                # Estilos (~2000 líneas)
│       ├── Variables CSS (temas)
│       ├── Reset y base
│       ├── Componentes
│       ├── Responsive
│       └── Print styles
│
├── js/
│   ├── db.js                    # Base de datos (~500 líneas)
│   │   ├── NegiocioDB class
│   │   ├── Métodos CRUD
│   │   ├── Reportes
│   │   └── Cálculos
│   │
│   ├── app.js                   # Lógica principal (~900 líneas)
│   │   ├── Inicialización
│   │   ├── Event listeners
│   │   ├── Módulos (6 tablas)
│   │   └── Utilidades
│   │
│   └── demo.js                  # Datos de ejemplo (~350 líneas)
│       ├── Productos demo
│       ├── Clientes demo
│       └── Ventas demo
│
└── img/                         # Carpeta para assets future
```

## 🔌 API Principal - Clase NegiocioDB

### Inicialización
```javascript
const db = new NegiocioDB();
// Crea o recupera BD de localStorage
```

### Métodos de Productos

```javascript
// Obtener
db.obtenerProductos()                    // Array de todos
db.obtenerProductoById(id)               // By ID
db.obtenerProductoByCodigo(codigo)       // By código
db.buscarProductos(texto)                // Búsqueda fuzzy

// Crear
db.agregarProducto({
    nombre: "string",
    codigo: "string|null",
    precioCompra: number,
    precioVenta: number,
    stock: number,
    stockMin: number
})

// Actualizar
db.actualizarProducto(id, {
    stock: number,
    precioVenta: number,
    // ... otros campos
})

// Eliminar
db.eliminarProducto(id)

// Utilidades
db.obtenerProductosBajoStock()          // stock <= stockMin
db.obtenerProductosAgotados()            // stock == 0
db.descontarStock(productoId, cantidad)
db.agregarStock(productoId, cantidad)
```

### Métodos de Ventas

```javascript
// Registrar venta (descuenta stock automáticamente)
db.registrarVenta({
    productoId: "string",
    productoNombre: "string",
    cantidad: number,
    precioUnitario: number,
    total: number,
    metodo: "efectivo|debate|credito|fiado",
    clienteId: "string|null",
    clienteNombre: "string|null"
})

// Consultar
db.obtenerVentas()                       // Todas
db.obtenerVentasByFecha(fecha)           // De un día
db.obtenerVentasEnRango(inicio, fin)     // Rango personalizado
db.obtenerVentasRecientes(cantidad)      // Últimas N

// Cálculos
db.calcularTotalVentas(ventasArray)      // Suma total
db.calcularGanancias(ventasArray)        // Ingresos - Costos
```

### Métodos de Clientes

```javascript
// Registrar cliente
db.agregarCliente({
    nombre: "string",
    telefono: "string",
    direccion: "string|null"
})

// Consultar
db.obtenerClientes()                     // Todos
db.obtenerClienteById(id)                // By ID
db.buscarClientes(texto)                 // Por nombre o teléfono

// Pagos
db.registrarPagoCliente(clienteId, monto)
db.obtenerTotalDeudas()                  // Suma todas deudas
```

### Métodos de Caja

```javascript
// Gestión
db.abrirCaja(montoInicial = 0)
db.cerrarCaja()                          // Retorna objeto cierre

// Movimientos
db.registrarMovimientoCaja(
    tipo: "ingreso|egreso",
    monto: number,
    concepto: "string"
)

// Consultar
db.obtenerEstadoCaja()                   // Estado actual
db.obtenerHistoricoCierres()             // Historial

// Actualizar
db.actualizarSaldoCaja()                 // Recalcula saldo
```

### Métodos de Reportes

```javascript
// Reporte de un día específico
db.generarReporteDiario(fecha = new Date())
// Retorna: {
//   fecha, totalVentas, ganancias, cantidadVentas,
//   detalleMetodos: {efectivo, debate, credito, fiado},
//   ventasDetalle: []
// }

// Reporte de período
db.generarReportePeriodo(fechaInicio, fechaFin)
// Retorna: {
//   fechaInicio, fechaFin, totalVentas, ganancias,
//   cantidadVentas, detalleMetodos, topProductos,
//   totalDeudas, ventasDetalle
// }
```

## 🎯 Flujos Principales de Negocio

### 1. Venta Simple (Efectivo/Débito)
```
Usuario busca producto
    ↓
Selecciona cantidad
    ↓
Elige método (efectivo/débito)
    ↓
Confirma venta
    ↓
db.registrarVenta() ejecuta:
  - Crea registro de venta
  - Descuenta stock automáticamente
  - Actualiza saldo caja si métodos electrónicos
```

### 2. Venta Fiada
```
Usuario busca producto
    ↓
Elige "Fiado"
    ↓
Busca/Crea cliente
    ↓
Confirma venta
    ↓
db.registrarVenta() ejecuta:
  - Crea registro de venta
  - Descuenta stock automáticamente
  - Suma deuda al cliente
```

### 3. Pago de Deuda
```
Usuario selecciona cliente con deuda
    ↓
Ingresa monto a pagar
    ↓
db.registrarPagoCliente() ejecuta:
  - Registra pago en historial
  - Descuenta de deuda
  - Actualiza saldo caja
```

### 4. Ciclo de Caja
```
Mañana: Abre caja (monto inicial)
    ↓
Durante día: Sistema acumula ventas
    ↓
Tarde: Cierre de caja
  - Calcula: inicial + ventas - egresos
  - Guarda en histórico
  - Abre nueva caja (si es necesario)
```

## 💾 Estructura de Datos

### Producto
```javascript
{
    id: "1704067200000",                    // Timestamp único
    nombre: "Leche entera 1L",
    codigo: "LECH-001",
    precioCompra: 45,
    precioVenta: 55,
    stock: 25,
    stockMin: 5,
    fechaCreacion: "2024-01-01T10:00:00.000Z"
}
```

### Venta
```javascript
{
    id: "1704067234567",
    fecha: "2024-01-15T14:30:00.000Z",
    productoId: "1704067200000",
    productoNombre: "Leche entera 1L",
    cantidad: 2,
    precioUnitario: 55,
    total: 110,
    metodo: "efectivo",                    // enum
    clienteId: null,                        // Solo fiados
    clienteNombre: null
}
```

### Cliente
```javascript
{
    id: "1704067300000",
    nombre: "Juan García",
    telefono: "123456789",
    direccion: "Calle Principal 123",
    deuda: 300,                             // Suma de fiados no pagados
    compras: 5,                             // Contador de transacciones
    pagos: [
        {
            fecha: "2024-01-10T10:00:00.000Z",
            monto: 200,
            saldoRestante: 300
        }
    ],
    ultimaCompra: "2024-01-15T14:30:00.000Z",
    fechaCreacion: "2024-01-01T10:00:00.000Z"
}
```

### Estado de Caja
```javascript
{
    abierta: true,                          // boolean
    saldoActual: 1050.50,                   // Dinero total en caja
    horaApertura: "2024-01-15T09:00:00.000Z",
    movimientos: [
        {
            tipo: "ingreso",                // "ingreso" | "egreso"
            monto: 500,
            concepto: "Monto inicial",
            fecha: "2024-01-15T09:00:00.000Z"
        }
    ],
    cierres: [
        {
            fecha: "2024-01-14T20:00:00.000Z",
            saldoFinal: 2340.50,
            ventasDelDia: 15,
            movimientos: [...]
        }
    ]
}
```

## 🎨 Sistema de Temas y Estilos

### Variables CSS (Personalizables)
```css
--color-primary: #065f46;           // Verde principal
--color-primary-dark: #0d4b39;      // + oscuro
--color-primary-light: #10b981;     // + claro
--color-secondary: #f59e0b;         // Naranja
--color-danger: #ef4444;            // Rojo
--color-warning: #f97316;           // Naranja oscuro
--color-success: #22c55e;           // Verde éxito
--color-info: #3b82f6;              // Azul
```

### Componentes CSS
- `.btn-*`: Botones (primary, secondary, danger, lg, sm, xs)
- `.form-*`: Formularios y inputs
- `.card`: Tarjetas
- `.grid-2`: Grid responsive
- `.alerta-*`: Alertas
- `.tabla-*`: Tablas

## 📊 Cálculos de Negocio

### Ganancia por Producto
```
Ganancia = (Precio Venta - Precio Compra) × Cantidad Vendida
```

### Ganancia Total
```
Ganancia Total = Σ(Precio Venta - Precio Compra) × Cantidad
                 para todas las ventas
```

### Margen de Ganancia %
```
Margen % = ((Precio Venta - Precio Compra) / Precio Venta) × 100
```

### Deuda Total Cliente
```
Deuda = Σ Venta.total donde metodo='fiado'
      - Σ Pago.monto
```

### Saldo Caja
```
Saldo = Monto Inicial
      + Σ Movimientos ingreso
      - Σ Movimientos egreso
      + Σ Ventas (efectivo/débito/crédito)
      (no incluye fiados hasta que se paguen)
```

## 🔄 Flujo de Eventos

### Inicialización
```
DOMContentLoaded
    ↓
inicializarApp()
    ├─ actualizarFecha()
    ├─ actualizarSaldoCaja()
    ├─ cargarVentasRecientes()
    ├─ configurarEventos()
    └─ setInterval(actualizarFecha, 1000)
```

### Cambio de Tab
```
click -> .tab-btn
    ↓
cambiarTab(tabName)
    ├─ Mostrar/ocultar sections
    ├─ Cargar datos específicos:
    │   ├─ Productos → cargarListaProductos()
    │   ├─ Inventario → actualizarTablaInventario()
    │   ├─ Clientes → cargarListaClientes()
    │   ├─ Caja → actualizarEstadoCaja()
    │   └─ Reportes → actualizarReporte()
    └─ Renderizar UI
```

### Venta Rápida
```
input -> #buscarProducto
    ↓
mostrarProductosBusqueda()
    ├─ db.buscarProductos(texto)
    ├─ Renderizar opciones
    └─ click -> seleccionar
         ↓
         seleccionarProductoVenta(producto)
         ├─ Mostrar cantidad/método
         ├─ actualizarResumenVenta()
         └─ Escuchar btn confirmar
              ↓
              completarVenta()
              ├─ Validaciones
              ├─ db.registrarVenta()
              ├─ actualizarSaldoCaja()
              ├─ cargarVentasRecientes()
              ├─ mostrarAlertaExito()
              └─ limpiarVenta()
```

## 🧪 Testing y Debugging

### Inspeccionar Datos
```javascript
// En consola (F12):
db.obtenerDatos()                    // Ver todo
db.obtenerProductos()                // Productos
db.obtenerVentas()                   // Ventas
db.obtenerClientes()                 // Clientes
db.obtenerEstadoCaja()              // Caja
```

### Cargar Demo
```javascript
cargarDatosDemo()                    // Agregar datos de ejemplo
```

### Respaldar Datos
```javascript
exportarBackup()                     // Descargar JSON
```

### Restaurar
```javascript
// Copiar contenido del backup JSON
const datos = {...};
localStorage.setItem('almacen_negocio_db', JSON.stringify(datos));
location.reload();
```

## 🚀 Optimizaciones Aplicadas

### Performance
- ✅ Sin dependencias externas (0 KB extras)
- ✅ localStorage optimizado (rápido para datos < 5MB)
- ✅ Búsqueda O(n) - aceptable para pequeños inventarios
- ✅ Renderizado diferencial (solo actualiza lo necesario)

### UX/Mobile
- ✅ Touch-friendly buttons (mín 44x44px)
- ✅ Mobile-first CSS (layout flexible)
- ✅ Offline-first (funciona sin conexión)
- ✅ PWA manifest (instalable como app)

### Accesibilidad
- ✅ Contraste de colores WCAG AA
- ✅ Semántica HTML5
- ✅ Etiquetas form correctas
- ✅ Responsive en cualquier pantalla

## 📈 Escalabilidad Futura

### Si la BD crece:
```javascript
// Cambiar a IndexedDB (mejor para > 5MB):
// - Async/Promise-based
// - Mayor límite de almacenamiento
// - Más rápido para queries complejas
```

### Si necesitas multi-dispositivo:
```javascript
// Sincronizar con servidor:
// - POST /api/ventas (guardar en nube)
// - GET /api/ventas (sincronizar)
// - Usar service workers avanzados
```

### Si necesitas multi-usuario:
```javascript
// Agregar autenticación:
// - Login básico con contraseña
// - Roles de usuario
// - Historial de auditoria
```

## 🔗 Dependencias

**CERO dependencias externas**. Solo HTML5 APIs nativas:
- localStorage (persistencia)
- Fetch API (futuro para server)
- Web Storage API
- LocalDateTime (Intl.DateTimeFormat)

## 📝 Notas de Desarrollo

### Convenciones
- IDs de BD: Timestamp (nuevo `Date.now()` = único)
- Fechas: ISO 8601 strings (compatible con JSON)
- Énums: lowercase (efectivo, debate, credito, fiado)
- Dinero: números flotantes (usar `toFixed(2)` en UI)

### Seguridad
- localStorage NO es seguro (encriptar si datos sensibles)
- Validar inputs en UI y BD
- Sanitizar HTML antes de renderizar
- CORS no aplica (app local)

---

**¡La aplicación está lista para producción!** Usa esta documentación para personalizarla según tus necesidades. 🚀
