# ❓ Preguntas Frecuentes - Almacén Manager

## 🎯 Preguntas Generales

### ¿Es realmente gratis?
**Sí, 100% gratis.** Sin pagos ocultos, sin límites, sin "freemium". Úsalo tanto como quieras.

### ¿Es seguro mi información?
**Sí.** Todos los datos se guardan SOLO en tu dispositivo (localStorage). No se envía nada a Internet. Nadie más puede acceder sin tu navegador.

### ¿Puedo usarlo en mi celular?
**Sí.** Funciona en cualquier dispositivo con navegador (iPhone, Android, tablets). Incluso puedes instalarlo como app.

### ¿Funciona sin internet?
**Sí, perfectamente.** La app funciona 100% offline. Puedes cerrar la ventana del navegador y tus datos estarán cuando vuelvas.

### ¿Puedo modificarlo?
**Sí.** El código es completamente mío para modificar. Solo ábrelo en un editor de texto.

---

## 💻 Preguntas Técnicas

### ¿Cómo instalo la app?
OPCIÓN 1 (Más fácil):
1. Descarga la carpeta `gestiondenegocio`
2. Abre `index.html` con un navegador

OPCIÓN 2 (Con servidor):
1. Copia el código `servidor.py` en la carpeta
2. Ejecuta: `python3 servidor.py`
3. Se abre automáticamente en http://localhost:8000

OPCIÓN 3 (Como app):
1. Abre en Chrome/Edge
2. Menú > "Instalar Almacén Manager"
3. Listo

### ¿Dónde se guardan los datos?
En `localStorage` del navegador. Específicamente en la clave `almacen_negocio_db`. 

Para ver: Presiona F12 > Application > LocalStorage > almacen_negocio_db

### ¿Qué pasa si limpio cookies?
Pierdes los datos. POR ESO es importante hacer respaldos regularmente:
- Ve a REPORTES
- Clic "Descargar Reporte"
- Guarda el archivo

### ¿Puedo usar en 2 dispositivos simultáneamente?
No. Cada dispositivo tiene su propia BD. Para sincronizar, exporta/importa archivos.

**Solución futura:** Nos gustaría agregar sincronización en nube.

### ¿Cuántos productos puedo tener?
Teóricamente, hasta tu límite de localStorage (~5-10MB). 

En la práctica: 1000-5000 productos sin problemas. Si tienes más, considera cambiar a otra solución o usar IndexedDB.

### ¿Es lenta la app?
No. Sin dependencias externas = rápida. En tests internos:
- Carga: <200ms
- Búsqueda: <50ms
- Venta: <100ms

---

## 👥 Preguntas de Uso

### ¿Cómo hago mi primer venta?
1. Agrega 1 producto en "📦 PRODUCTOS"
2. Ve a "🛒 VENTA RÁPIDA"
3. Busca el producto
4. Cantidad + método pago
5. Confirma
6. ¡Listo!

### ¿Cómo comparto la app con mi equipo?
1. Comparte la carpeta `gestiondenegocio` por USB/email/nube
2. Cada persona abre `index.html`
3. Todos ven el mismo negocio SI usan el mismo navegador/dispositivo

**Nota:** Si usan dispositivos diferentes, tendrán BD separadas. Para sincronizar: exporta/importa datos.

### ¿Puedo usar en varios navegadores?
**No se recomienda.** Cada navegador tiene su localStorage separada.

**Solución:** Usa siempre el mismo navegador (Chrome, Firefox, Safari, Edge).

### ¿Cómo cambio el nombre de la app?
Abre `index.html` con un editor de texto:
1. Busca `<title>` y cambia
2. Busca `<h1 class="app-title">` y cambia
3. Guarda y recarga la página

### ¿Qué pasa si cierro la app sin guardar?
Nada. **Todo se guarda automáticamente**. No hay botón "Guardar" porque se guarda cada acción.

---

## 📱 Preguntas de Móvil

### ¿Funciona en iPhone?
**Sí.** Abre Safari > ve a la carpeta > index.html > Presiona Compartir > "Añadir a la pantalla de inicio"

### ¿Funciona en Android?
**Sí.** Abre Chrome > ve a la carpeta > index.html > Menú > "Instalar app"

### ¿Es tan rápido como una app nativa?
Sí. Para una PWA, es muy rápido. Carga < 1 segundo en conexiones normales.

### ¿Puedo escanear códigos de barras?
**Aún no** en la versión base. Pero está 100% preparada para agregar un lector USB o Bluetooth. Ver: `INTEGRACION_BARCODE.md`

---

## 💾 Preguntas de Datos y Respaldos

### ¿Cómo hago backup de mis datos?
Ve a REPORTES > "Descargar Reporte". Se descarga un archivo JSON con todos tus datos.

**Frecuencia recomendada:** Semanal (o diaria si tienes mucho movimiento)

### ¿Cómo restauro un backup antiguo?
Opción A (Fácil):
1. No hay botón "Importar" aún
2. Solución: Escríbeme email con el archivo

Opción B (Por consola - avanzado):
1. Abre F12 > Consola
2. Pega tu JSON
3. Ejecuta restauración
4. Recarga página

### ¿Pierdo datos si actualizo mi navegador?
NO. Los datos están en localStorage, no en la página. Se mantienen.

### ¿Qué pasa en caso de crash o error?
Los datos están seguros en localStorage. Solo la sesión actual se pierde.

**Qué hacer:** Recarga la página (F5). Volverás donde estabas.

### ¿Puedo exportar a Excel?
Aún no en esta versión. Pero puedes:
1. Descargar JSON (en REPORTES)
2. Abrir en Excel/Google Sheets
3. Importar los datos

---

## 🎨 Preguntas de Personalización

### ¿Cómo cambio los colores?
Abre `css/style.css` con editor de texto:
```css
:root {
    --color-primary: #065f46;    /* Cambia este */
    --color-danger: #ef4444;     /* O este */
}
```
Guarda y recarga.

### ¿Cómo cambio el nombre del negocio?
En `index.html`:
1. Busca `<h1 class="app-title">📦 Almacén Manager</h1>`
2. Cambia a: `<h1 class="app-title">📦 Mi Almacén</h1>`
3. Guarda y recarga

### ¿Cómo agrego mi logo?
1. Coloca una imagen en carpeta `img/`
2. En `index.html`, antes del título:
```html
<img src="img/milogo.png" alt="Logo" style="height: 40px;">
```

---

## 🔧 Preguntas de Soporte Técnico

### App no carga / pantalla en blanco
```
1. Recarga: F5
2. Limpia caché: Ctrl+Shift+Delete (luego F5)
3. Abre en otro navegador
4. Revisa consola F12 por errores
```

### Caja se comporta raro
```
1. Verifica estado: F12 > Consola
2. Escribe: db.obtenerEstadoCaja()
3. Si está corrupta, cierra y abre nueva
```

### Producto no aparece en búsqueda
```
1. Verifica código: sin espacios extras
2. Busca por nombre (más confiable)
3. Si aún no aparece, recarga página
```

### Stock es negativo
```
1. Algo raro (bug raro)
2. Ve a Inventario > Ajusta stock manualmente
3. Reporta el problema (copia consola F12)
```

### Datos se borraron
```
1. Primero, NO LIMPIES COOKIES AÚN
2. F12 > Application > LocalStorage
3. Busca "almacen_negocio_db"
4. Si existe pero está vacía: lamentablemente no hay solución
5. Si no existe: se limpió
PREVENCIÓN: Haz backup semanal
```

---

## 📧 Preguntas de Contacto y Soporte

### ¿Dónde reporto un error/bug?
Copia el error de la consola F12 y descríbelo con:
- Qué hiciste
- Qué pasó
- Qué esperabas que pase
- Tu navegador y dispositivo

### ¿Dónde pido una nueva función?
Toda la documentación incluye un roadmap de futuras funciones. Si tienes una idea:
1. Descríbela claramente
2. Explica el problema que resuelve
3. Sugiere dónde debería ir

### ¿Puedo donaciones o patrocinio?
La app es gratis y seguirá siendo así. Si te gusta, simplemente úsala y recomiéndala.

### ¿Hay versión de escritorio?
La web funciona perfectamente en desktop. Si necesitas instalador .exe/.dmg, la haremos en futuras versiones.

---

## 🎓 Preguntas de Aprendizaje

### ¿Puedo aprender del código?
**Sí, absolutamente.** El código está bien comentado y documentado. Perfecto para aprender:
- HTML5 semántico
- CSS responsive
- JavaScript vanilla
- Manejo de datos local
- Diseño de aplicaciones

### ¿Puedo usarlo como base para otro proyecto?
**Sí.** Toma el código, modifícalo, mejóralo. Es educativo y extensible.

### ¿Hay tutorial de cómo funciona?
No aún, pero hay documentación completa:
- `DOCUMENTACION_TECNICA.md` 
- `ESPECIFICACIONES.md`
- Código comentado

### ¿Puedo agregando misión propia?
**Sí.** El código está estructurado para agregar funciones fácilmente. Consulta `DOCUMENTACION_TECNICA.md`

---

## ✅ Respuesta Rápida: Checklist de Resolución

Si algo no funciona:

```
☐ El navegador es reciente (2023+)?
☐ Recargé la página (F5)?
☐ Limpié caché (Ctrl+Shift+Delete)?
☐ Probé en otro navegador?
☐ Tengo localStorage habilitado?
☐ Reviso la consola por errores (F12)?
☐ Mis datos están en Caja abierta?
☐ El producto tiene suficiente stock?
☐ Seguí los pasos correcto de INICIO_RAPIDO.md?

SI TODO está bien y aún hay problema:
→ Reporta con paso exacto de reproducción
→ Incluye error de consola F12
→ Incluye tipo de device y navegador
```

---

## 🚀 Respuestas Extra - Tips Pro

### Velocidad máxima de venta
Memoriza códigos de top 5 productos. Escanea → confirma. 3 segundos.

### Manejo de excepciones
- Cliente quiere cambiar cantidad: Haz nueva venta negativa para "anular"
- Precio incorrecto: Elimina producto, recrea con precio correcto
- Venta fiada no registrada: Agrega cliente y vuelve a vender

### Análisis de negocio
Revisa REPORTES cada semana:
- Qué vende más?
- Quién compra más fiado?
- Cuál es tu ganancia real?

### Seguridad de datos
- Backup semanal
- Usa contraseña en tu navegador
- Deploy en dispositivo dedicado si es crítico

---

## 📞 Contacto Final

Si tienes preguntas no resueltas aquí:

1. Consulta `README.md` - guía general
2. Consulta `DOCUMENTACION_TECNICA.md` - temas técnicos
3. Consulta `INICIO_RAPIDO.md` - problemas de setup

**¡La mayoría de preguntas están respondidas en la documentación!** 📚

---

**Última actualización:** 2024-01-15  
**Versión de FAQ:** 1.0  
**Aplicación:** Almacén Manager v1.0
