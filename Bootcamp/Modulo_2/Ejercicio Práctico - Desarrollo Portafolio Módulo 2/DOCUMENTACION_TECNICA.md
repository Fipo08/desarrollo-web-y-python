# Documentación Técnica - FipoTechPro Solutions Ecommerce MVP

## Arquitectura General

El proyecto sigue una arquitectura **frontend-only** con persistencia en el navegador:

```
┌─────────────────────────────────────────┐
│          INTERFAZ (HTML/CSS)            │
│  Home → Detalle → Carrito → Pago       │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│    LÓGICA (JavaScript Vanilla)          │
│  - Gestión de Carrito                  │
│  - Renderizado Dinámico                │
│  - Event Handling                      │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│    ALMACENAMIENTO (localStorage)        │
│  - Carrito persistente                 │
│  - Producto seleccionado               │
└─────────────────────────────────────────┘
```

## Flujo de Usuario

### 1. **Entrada al Home**
- Carga `index.html`
- JavaScript ejecuta `cargarProductos()` desde `data/productos.json`
- Se renderiza grilla de productos con Bootstrap
- localStorage se inicializa con carrito vacío

### 2. **Exploración de Servicios**
- Usuario ve cards de 6 servicios diferentes
- Cards muestran: imagen, nombre, descripción corta, precio
- Botones: "Ver Más" (detalle) y "Agregar" (carrito)

### 3. **Ver Detalle**
- Click en "Ver Más" guarda ID con localStorage
- Redirecciona a `detalle.html`
- Script carga producto completo con especificaciones
- Botón "Agregar al Carrito" disponible

### 4. **Gestión del Carrito**
- Clic en cualquier "Agregar" → alerta de confirmación
- Badge en navbar actualiza cantidad en tiempo real
- Carrito persistente en localStorage
- Página `carrito.html` muestra resumen con totales + IVA

### 5. **Checkout Simulado**
- Click en "Proceder al Pago"
- Alerta de compra exitosa
- Carrito se vacía automáticamente

## Estructura de Datos

### productos.json

```json
{
  "id": 1,
  "nombre": "Limpieza Profunda de Equipo",
  "precio": 50,
  "imagen": "https://via.placeholder.com/300x200",
  "descripcion": "...",
  "especificaciones": {
    "duracion": "1-2 horas",
    "incluye": "...",
    "garantia": "...",
    "herramientas": "..."
  }
}
```

### localStorage Structure

**carrito**:
```javascript
[
  {
    "id": 1,
    "nombre": "Limpieza Profunda",
    "precio": 50,
    "imagen": "...",
    "cantidad": 2
  }
]
```

**productoSeleccionado**:
```javascript
"1"  // ID numérico como string
```

## Funciones Principales (script.js)

| Función | Responsabilidad |
|---------|-----------------|
| `cargarProductos()` | Fetch de datos desde JSON |
| `renderizarProductos()` | Generación de HTML de cards |
| `agregarAlCarrito(id)` | Lógica de agregar items |
| `cargarDetalle()` | Renderizar página de detalle |
| `renderizarCarrito()` | Mostrar resumen de compra |
| `actualizarContadorCarrito()` | Update badge en navbar |
| `guardarCarrito()` | Persistir en localStorage |
| `actualizarCantidad(id, cantidad)` | Modificar cantidad |
| `eliminarDelCarrito(id)` | Remover item |
| `procederPago()` | Simular transacción |

## CSS Personalizado

### Variables Definidas

```css
--primary-color: #0d1b2a
--secondary-color: #1e3a5f
--accent-color: #00d4ff
--dark-bg: #0a0e27
--card-bg: #1a2a4a
--text-light: #e0e0e0
--border-color: #00d4ff
```

### Media Queries

- **Desktop**: ≥1024px (full layout)
- **Tablet**: 768px - 1024px (ajustes de espaciado)
- **Mobile**: ≤768px (single column)
- **Ultra-Mobile**: ≤420px (optimización extrema)

## Bootstrap 5 Componentes Usados

- `navbar` - Navegación sticky top
- `card` - Cards de productos
- `button` - Botones personalizados
- `badge` - Contador del carrito
- `grid` - Layout responsivo (col-12, col-md-4, etc)
- `form` - Formulario de contacto
- `container` - Contenedor fluid/fijo

## Performance

- **Carga inicial**: ~100ms (sin servidor)
- **Renderizado productos**: ~150ms (6 items)
- **localStorage**: Acceso inmediato (0ms)
- **Navegación**: Instant (sin API calls)

## SEO y Accesibilidad

- Meta charset UTF-8
- Meta viewport responsive
- Etiquetas semánticas
- Alt text en imágenes
- Estructura heading lógica (H1 → H5)
- Suficiente contraste de color (WCAG AA)
- Forms accesibles con labels

## Testing Manual (QA)

### Mobile (420px)
- ✓ Navbar colapsa en hamburger
- ✓ Cards en single column
- ✓ Botones readable sin zoom
- ✓ Badge contador visible

### Tablet (768px)
- ✓ Cards en 2 columnas
- ✓ Hero text escalado
- ✓ Footer en 2 colunas

### Desktop (1024px+)
- ✓ Cards en 3 columnas
- ✓ Hover effects funcionan
- ✓ Navbar desplegado

### Funcionalidad
- ✓ Agregar servicio → contador sube
- ✓ localStorage persiste recarga
- ✓ Detalle carga producto correcto
- ✓ Carrito suma totales + IVA correcto
- ✓ Eliminar item → datos actualizan

## Mejoras Futuras (No Implementadas)

1. Backend Node.js/Express para persistencia servidor
2. Database real (MongoDB, PostgreSQL)
3. Sistema de autenticación de usuarios
4. Pasarela de pago real (Stripe, PayPal)
5. Admin panel para gestión de productos
6. Búsqueda y filtros avanzados
7. Ratings y reviews de usuarios
8. Email de confirmación
9. Dashboard de ordenes del usuario
10. Progressive Web App (PWA)

**Último actualizado**: 26/02/2026

---

*Proyecto de FipoTechPro Solutions - Servicios Informáticos Profesionales*
