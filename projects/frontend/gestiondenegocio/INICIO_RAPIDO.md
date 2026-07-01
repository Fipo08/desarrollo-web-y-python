# 🚀 Inicio Rápido - Almacén Manager

## 5 Minutos para Empezar

### Paso 1: Abre la App (30 segundos)
1. Busca la carpeta `gestiondenegocio`
2. Haz doble clic en `index.html`
3. Se abre en tu navegador
4. **¡Listo!** 🎉

### Paso 2: Carga Datos de Ejemplo (30 segundos)
Para ver cómo funciona con datos:

1. Presiona **F12** (abre consola)
2. Copia y pega:
```javascript
cargarDatosDemo()
```
3. Presiona **ENTER**
4. Se recarga con 12 productos, 3 clientes y ventas de ejemplo

### Paso 3: Prueba Venta Rápida (1 minuto)
1. Apareces en tab **"🛒 VENTA RÁPIDA"**
2. Escribe "Leche" en Buscar Producto
3. Haz clic en "Leche entera 1L"
4. Cantidad: 2
5. Método: "💵 Efectivo"
6. Clic en "✓ Confirmar Venta"
7. ¡Venta registrada! ✅

### Paso 4: Revisa Inventario (1 minuto)
1. Clic en tab **"📊 INVENTARIO"**
2. Ve alertas de stock bajo
3. Verás productos agotados
4. Haz clic en "Ajustar" para cambiar stock

### Paso 5: Revisa Reportes (2 minutos)
1. Clic en tab **"📈 REPORTES"**
2. Ve KPIs del día
3. Vendidos por método de pago
4. Top 5 productos

---

## 💼 Día Típico de Uso

### 🌅 A la Mañana
```
1. Abres app en navegador/móvil
2. Clic en "💵 CAJA" → "Abrir Caja"
3. Ingresas dinero inicial (ej: $1000)
4. ¡Caja abierta! 💰
```

### 📍 Durante el Día
```
Para CADA venta:

1. Clic en "🛒 VENTA RÁPIDA"
2. Busca el producto (o escanea código)
3. Selecciona cantidad
4. Elige método de pago
5. Clic "Confirmar"
6. ¡HECHO! (2-3 segundos por venta)
```

### 🌆 Al Final del Día
```
1. Clic en "💵 CAJA" → "Cerrar Caja"
2. Sistema calcula total
3. Se guarda automáticamente
4. Clic en "📈 REPORTES"
5. Descargas reporte (opcional)
```

---

## 🎯 Tareas Comunes

### Agregar nuevo producto
```
1. Clic en "📦 PRODUCTOS"
2. "+ Agregar Producto"
3. Completa datos:
   - Nombre *
   - Código (opcional)
   - Precio compra *
   - Precio venta *
   - Stock inicial *
   - Stock mínimo (default: 5)
4. "Guardar Producto"
```

### Registrar cliente fiado
```
1. Clic en "👥 CLIENTES"
2. "+ Nuevo Cliente"
3. Nombre, teléfono, dirección (opt)
4. "Agregar Cliente"
5. Ahora puedes vender fiado a este cliente
```

### Cobrar deuda
```
1. Clic en "👥 CLIENTES"
2. Busca cliente (aparece con ⚠️ si debe)
3. Clic "💵 Pago"
4. Ingresa monto
5. ¡Deuda actualizada!
```

### Movimiento de caja (ingreso/egreso)
```
1. Clic en "💵 CAJA"
2. Caja debe estar abierta
3. Campo "Registrar Movimiento":
   - Tipo: Ingreso o Egreso
   - Monto: cantidad
   - Concepto: descripción
4. Clic "+".
```

### Revisar historial de cliente
```
1. Clic en "👥 CLIENTES"
2. Clic en cliente
3. Clic "📋 Historial" (en desarrollo)
4. Ver sus compras y pagos
```

---

## 💡 Tips Profesionales

### ⚡ Aumenta Velocidad
- **Memoriza códigos de barras** de top productos
- **Usa tecla Tab** para navegar campos
- **Atajo de teclado** (próx. versión): Ctrl+V para venta rápida
- **Tablet en mostrador**: Más fácil que papel

### 📱 Mobil-Friendly
- App funciona perfectamente en celular
- Instálala: menú > "Instalar Almacén Manager"
- Icono en escritorio = acceso rápido
- Funciona offline (después de primer carga)

### 🔒 Seguridad de Datos
- **Respalda semanalmente**: Clic en REPORTES > "Descargar"
- **Nunca limpies cookies** (o pierdes datos)
- Datos se guardan **solo en tu dispositivo**
- Nadie más puede acceder sin tu navegador

### 📊 Análisis
- **Top productos**: Entiende qué vende
- **Métodos de pago**: Qué prefieren clientes
- **Ganancias**: Calcula margen real
- **Stock bajo**: Reorder automáticamente

### 💰 Ganancias
**Margen = Diferencia entre compra y venta**

```
Ejemplo:
- Producto cuesta: $50
- Lo vendes a:  $75
- Ganancia/unidad: $25
- Margen: 33%

Si vendes 100 unidades:
Ganancia total: $2500
```

---

## 🆘 Solución de Problemas Rápida

| Problema | Solución |
|----------|----------|
| **App muy lenta** | Actualiza página (F5) |
| **Los datos desaparecieron** | Limpiaste cookies / restaura backup |
| **Código de barras no funciona** | Ver INTEGRACION_BARCODE.md |
| **No puedo vender fiado** | Antes crea cliente en 👥 CLIENTES |
| **Caja no abre** | Debe cerrada primero la anterior |
| **Venta no aparece** | ¿Caja está abierta? Mira 💵 CAJA |
| **Stock negativo** | Bug raro, recarga la página |
| **¿Dónde están mis datos?** | localStorage del navegador (F12) |

---

## 📞 Soporte

### Preguntas Frecuentes

**P: ¿Dónde se guardan mis datos?**
R: En localStorage de tu navegador (encrypted localmente). Solo tú tienes acceso.

**P: ¿Puedo usar en 2 dispositivos?**
R: Actualmente No. Cada dispositivo tiene su BD separada. Puedes exportar/importar datos.

**P: ¿Funciona sin internet?**
R: SÍ. 100% offline. Internet no necesario.

**P: ¿Es gratis?**
R: SÍ. Completamente gratis. Abierto para modificar.

**P: ¿Puedo personalizarlo?**
R: SÍ. Ver DOCUMENTACION_TECNICA.md para cambiar colores, nombre, etc.

**P: ¿Pasa alguien mis datos a servidor?**
R: NO. Datos 100% privados en tu dispositivo. Sin conexión a internet = sin envíos.

---

## 🎓 Educando tu Equipo

Si otros usan tu Almacén Manager:

### Training Rápido (10 min)
```
1. Muestra VENTA RÁPIDA (1 min)
2. Explica que stock se descuenta auto
3. Muestra métodos de pago (1 min)
4. Explica fiados (2 min)
5. Muestra CAJA (2 min)
6. Muestra REPORTES (2 min)
7. Responde preguntas (2 min)
```

### Manual en Papel
Imprime esta sección para dejarlo cerca del registro:
```
🛒 VENTA RÁPIDA
1. Busca producto
2. Elige cantidad
3. Método de pago
4. Confirma

💵 Abre caja = INICIO DEL DÍA
💵 Cierra caja = CIERRE DEL DÍA
```

---

## 🔔 Checklist Diario

```
☐ MAÑANA:
  ☐ Abrir caja
  ☐ Revisar alertas de stock bajo
  ☐ Ver deudas activas (👥)

☐ DURANTE EL DÍA:
  ☐ Usar VENTA RÁPIDA para ventas
  ☐ Registrar clientes nuevos
  ☐ Anotar movimientos especiales

☐ TARDE/NOCHE:
  ☐ Cerrar caja
  ☐ Revisar reporte del día
  ☐ Descargar backup (opcional)
  ☐ Revisar stock bajo mañana
```

---

## 💻 Cosas Técnicas (si te interesa)

### Cambiar Color Principal
```
Archivo: css/style.css
Busca: --color-primary: #065f46;
Cambia a: --color-primary: #0066cc; (azul)
Guarda y recarga
```

### Cambiar Nombre App
```
Archivo: index.html
Busca: <title>Gestor de Negocio
Cambia a: <title>Mi Almacén
Busca: <h1 class="app-title">📦 Almacén Manager
Cambia a: <h1 class="app-title">📦 Mi Almacén
```

### Ver Datos Guardados
```
Navegador: F12 > Application > LocalStorage
Busca: almacen_negocio_db
Ves JSON con todos los datos
```

---

## 🎁 Próximas Características (¡Pronto!)

- [ ] Lector de código de barras integrado
- [ ] Exportación a Excel
- [ ] Gráficos más avanzados
- [ ] Sincronización en nube
- [ ] Multi-usuario
- [ ] Notificaciones
- [ ] Integración WhatsApp (para deudores)
- [ ] Predicción de stock

---

## 📧 Feedback

¿Ideas para mejorar? Modifica el código según tus necesidades. Es 100% tuyo.

**¡Que tengas excelentes ventas! 📱💰**

---

**Última actualización:** 2024-01-15  
**Versión:** 1.0 (Release)  
**Status:** ✅ Producción Ready
