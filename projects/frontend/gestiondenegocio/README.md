# 📦 Almacén Manager - Sistema de Gestión de Negocio

Una aplicación web moderna, intuitiva y completamente funcional para gestionar pequeños negocios, almacenes y minimarkets. Diseñada para personas sin conocimientos técnicos.

## ✨ Características Principales

### 🛒 **Venta Rápida**
- Búsqueda instantánea de productos por nombre o código
- Interfaz optimizada para registrar ventas en segundos
- Métodos de pago: Efectivo, Débito, Crédito, Fiado
- Resumen en tiempo real del total
- Historial de últimas ventas

### 📦 **Gestión de Productos**
- Agregar/editar productos con nombre, código, precios (compra/venta)
- Control automático de stock
- Alertas visuales para stock bajo
- Cálculo automático de ganancias por unidad

### 📊 **Control de Inventario**
- Vista completa del inventario con alertas
- Filtros por stock bajo, agotado
- Alertas de reorden automáticas
- Ajuste rápido de stock

### 👥 **Gestión de Clientes Fiados**
- Registro de clientes con teléfono y dirección
- Seguimiento de deudas en tiempo real
- Historial de compras y pagos
- Registro de pagos parciales

### 💵 **Control de Caja**
- Apertura y cierre de caja diaria
- Registro de movimientos (ingresos/egresos)
- Saldo actualizado automáticamente
- Histórico completo de cierres

### 📈 **Reportes y Análisis**
- KPIs: Total ventas, cantidad, ganancias, deudas
- Desglose por método de pago
- Top 5 productos más vendidos
- Períodos: Hoy, Semana, Mes, Personalizado
- Exportación e impresión

## 🚀 Cómo Usar

### Instalación (Sin necesidad de servidor)

#### Opción 1: Abrir directamente en el navegador
1. Descarga la carpeta `gestiondenegocio`
2. Abre el archivo `index.html` en tu navegador
3. ¡Listo! La app está lista para usar

#### Opción 2: Con servidor local (recomendado)

**Windows (PowerShell):**
```powershell
cd c:\Users\Feli\Desktop\Portafolio_v0\gestiondenegocio
python -m http.server 8000
# Luego abre: http://localhost:8000
```

**Mac/Linux:**
```bash
cd ~/Desktop/Portafolio_v0/gestiondenegocio
python3 -m http.server 8000
# Luego abre: http://localhost:8000
```

#### Opción 3: Instalar como Progressive Web App (PWA)
1. Abre la aplicación en Chrome/Brave
2. Haz clic en el menú (⋮) > "Instalar Almacén Manager"
3. Icono se añadirá a tu escritorio/inicio
4. **Funciona offline** después de la primera carga

## 📱 Compatibilidad

- ✅ Windows, Mac, Linux (navegador web)
- ✅ Android, iOS (navegador o app instalada)
- ✅ Tablets
- ✅ Funciona offline (todos los datos se guardan localmente)
- ✅ Responsive: Optimizado para móvil

## 🗄️ Estructura de Base de Datos

Todos los datos se guardan en **localStorage** de tu navegador (seguro y privado):

```javascript
{
  productos: [
    {
      id: "timestamp",
      nombre: "Nombre del producto",
      codigo: "ABC-123",
      precioCompra: 100,
      precioVenta: 150,
      stock: 20,
      stockMin: 5,
      fechaCreacion: "ISO8601"
    }
  ],
  
  ventas: [
    {
      id: "timestamp",
      fecha: "ISO8601",
      productoId: "id",
      productoNombre: "nombre",
      cantidad: 2,
      precioUnitario: 150,
      total: 300,
      metodo: "efectivo|debate|credito|fiado",
      clienteId: "id" (si es fiado),
      clienteNombre: "nombre"
    }
  ],
  
  clientes: [
    {
      id: "timestamp",
      nombre: "Nombre del cliente",
      telefono: "123456789",
      direccion: "Calle X",
      deuda: 500,
      compras: 5,
      pagos: [
        { fecha: "ISO8601", monto: 100, saldoRestante: 400 }
      ],
      fechaCreacion: "ISO8601"
    }
  ],
  
  caja: {
    abierta: false,
    saldoActual: 1000.50,
    horaApertura: "ISO8601",
    movimientos: [
      { tipo: "ingreso|egreso", monto: 100, concepto: "...", fecha: "ISO8601" }
    ],
    cierres: [
      { fecha: "ISO8601", saldoFinal: 950, ventasDelDia: 10, movimientos: [...] }
    ]
  }
}
```

## 📋 Flujo de Trabajo Recomendado

### Inicio de Día
1. Abre la app
2. Ve a **Caja** → Abre Caja (ingresa dinero inicial)
3. Verifica ** Inventario** → Revisa alertas de stock bajo

### Durante el Día
1. Para cada venta:
   - Ve a **Venta Rápida**
   - Busca producto
   - Selecciona cantidad y método de pago
   - Confirma venta
2. Si es venta fiada:
   - Si es cliente nuevo: ve a **Clientes** → Agrega cliente
   - Selecciona cliente en la venta

### Fin de Día
1. Ve a **Caja** → Cierra Caja
2. Ve a **Reportes** → Revisa KPIs del día
3. Exporta o imprime reporte si es necesario

## 🎯 Preparación para Códigos de Barras

La aplicación está 100% preparada para agregar un lector de códigos de barras:

1. El campo "Código" en productos soporta cualquier formato
2. La búsqueda funciona con códigos automáticamente
3. Para integrar lector: Captura el escaneo y dispara `seleccionarProductoVenta(producto)`

**Ejemplo de integración futura:**
```javascript
// Escucha cuando el lector escanea
document.addEventListener('keypress', (e) => {
  if (e.key === 'Enter' && enModoBuscaRapida) {
    const codigo = codigoScaneado;
    const producto = db.obtenerProductoByCodigo(codigo);
    if (producto) seleccionarProductoVenta(producto);
  }
});
```

## 🔒 Seguridad y Privacidad

- ✅ **Todos los datos guardan localmente** en tu dispositivo
- ✅ **No se envía información a servidores** externos
- ✅ **Datos privados** - solo tú accedes
- ⚠️ Si limpias cache del navegador, perderás datos
- 💡 **Solución**: Exporta reportes regularmente

## 💾 Copia de Seguridad

Para no perder datos:

### Manual (recomendado semanal)
1. Ve a **Reportes**
2. Haz clic **"Descargar Reporte"**
3. Guarda el archivo en carpeta segura

### Exportar todos los datos (JSON)
```javascript
// En consola del navegador (F12):
copy(JSON.stringify(localStorage.getItem('almacen_negocio_db')));
// Pega en archivo .txt o .json para guardar
```

### Restaurar desde respaldo
```javascript
// En consola:
localStorage.setItem('almacen_negocio_db', datosGuardados);
location.reload();
```

## 🎨 Personalización

### Cambiar nombre del negocio
La app usa "Almacén Manager". Para cambiar:
1. Abre `index.html` en un editor
2. Busca `<title>` y `<h1 class="app-title">`
3. Reemplaza el texto

### Cambiar colores
En `css/style.css`, modifica las variables CSS:
```css
--color-primary: #065f46;        /* Verde principal */
--color-primary-dark: #0d4b39;   /* Verde oscuro */
--color-secondary: #f59e0b;      /* Naranja/acentos */
```

## 🐛 Solución de Problemas

### "No aparece mi venta"
- Verifica que **Caja esté abierta** (💵 Control de Caja)
- Actualiza la página (F5)

### "Los datos desaparecieron"
- Limpiaste cache/cookies del navegador
- Solución: Revisa si tienes respaldo en archivo .json

### "La app se ve rara en móvil"
- Prueba en orientación vertical
- Actualiza tu navegador a última versión

### "¿Puedo usar en múltiples dispositivos?"
- Actualmente: No (datos solo en tu dispositivo local)
- Solución futura: Sincronización en la nube

## 📞 Funciones Futuras Planeadas

- [ ] Sincronización en la nube
- [ ] Exportación a Excel
- [ ] Reportes PDF automáticos
- [ ] Integración con lector de códigos de barras
- [ ] Multiusuario (contraseña)
- [ ] Historial completo de cliente
- [ ] Análisis gráfico avanzado
- [ ] Predicción de stock

## 📊 Especificaciones Técnicas

- **Lenguaje**: HTML5, CSS3, JavaScript Vanilla
- **Base de Datos**: LocalStorage (IndexedDB ready para upgrade)
- **Conexión**: Offline-first (funciona sin internet)
- **Responsivo**: Mobile-first design
- **Navegadores soportados**: Chrome, Firefox, Safari, Edge (últimas 2 versiones)
- **Tamaño**: ~150KB sin comprimir (usado sin dependencias externas)

## 📄 Estructura de Archivos

```
gestiondenegocio/
├── index.html           # Interfaz principal
├── manifest.json        # PWA manifest
├── README.md           # Este archivo
├── css/
│   └── style.css       # Estilos responsive
├── js/
│   ├── db.js           # Gestión de base de datos
│   └── app.js          # Lógica de la aplicación
└── img/                # Carpeta para imágenes futuras
```

## 📜 Licencia

Uso libre para propósitos personales y comerciales.

## 👨‍💻 Autor

Desarrollado como aplicación demo para portfolio.

---

**¿Preguntas o sugerencias?** Esta app está diseñada específicamente para ti. Modifícala según tus necesidades.

**¡Que disfrutes gestionando tu negocio! 📈💼**
