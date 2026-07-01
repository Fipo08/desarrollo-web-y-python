# 🔧 Guía de Integración - Lector de Códigos de Barras

Esta guía explica cómo integrar un lector de códigos de barras con **Almacén Manager**.

## 📋 Conceptos Básicos

Un lector de códigos de barras funciona como un **teclado virtual** que:
1. Lee el código impreso
2. Lo convierte en texto
3. Lo "escribe" en el campo activo
4. Presiona Enter automáticamente

## 🔌 Tipos de Lectores Soportados

### 1. **Lector USB (Recomendado para escritorio)**
- Precio: $15-50 USD
- Conexión: USB plug-and-play
- No requiere drivers adicionales
- Funciona automáticamente

### 2. **Lector Bluetooth (Móvil/Tablet)**
- Precio: $20-80 USD
- Conexión: Inalámbrica
- Rango: 10-20 metros
- Batería: Dura días/semanas

### 3. **Lector por audio jack (Móvil antiguo)**
- Precio: $5-15 USD
- Conexión: Conector 3.5mm
- Función: emite sonidos que se capturan

## ⚡ Configuración Rápida

### Conexión Física
1. Conecta el lector USB/Bluetooth a tu dispositivo
2. **No requiere software especial**
3. El navegador lo detecta automáticamente

### Prueba Rápida
```javascript
// Abre la consola (F12) y copia esto:
document.addEventListener('keypress', (e) => {
    console.log('Tecla presionada:', e.key);
});

// Ahora escanea un código de barras
// Deberías ver el código y el Enter en consola
```

## 💻 Implementación en la App

### Opción 1: Escaneo en "Venta Rápida" (RECOMENDADO)

Esta es la forma más intuitiva. El código se busca automáticamente en el campo de búsqueda.

```javascript
// En app.js, reemplaza la búsqueda de producto:

let codigoScaneado = '';

document.addEventListener('keypress', (e) => {
    // Solo si estamos en la sección de ventas
    if (!document.getElementById('ventas').classList.contains('active')) {
        return;
    }

    if (e.key === 'Enter') {
        // Si hay código escaneado, buscar el producto
        if (codigoScaneado.length > 0) {
            const producto = db.obtenerProductoByCodigo(codigoScaneado);
            if (producto) {
                seleccionarProductoVenta(producto);
            } else {
                mostrarAlertaExito('❌ Código no encontrado');
            }
            codigoScaneado = '';
            e.preventDefault();
        }
    } else if (e.key.match(/[a-zA-Z0-9\-]/)) {
        // Acumular caracteres del código
        codigoScaneado += e.key;
    }
});
```

### Opción 2: Campo de Entrada Dedicado

Agregar un campo oculto que capture automáticamente:

```html
<!-- En index.html, dentro de venta-container -->
<input type="hidden" id="lectorCodigoBarras" placeholder="(Lector escaneará aquí)">

<script>
const inputLector = document.getElementById('lectorCodigoBarras');

// Cuando el lector escanea (dispara Enter automáticamente)
inputLector.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const codigo = e.target.value;
        const producto = db.obtenerProductoByCodigo(codigo);
        
        if (producto) {
            seleccionarProductoVenta(producto);
        } else {
            alert('Código no encontrado: ' + codigo);
        }
        
        e.target.value = '';
        e.preventDefault();
    }
});

// Enfoca el input cuando se abre venta rápida
document.querySelector('[data-tab="ventas"]').addEventListener('click', () => {
    setTimeout(() => inputLector.focus(), 100);
});
</script>
```

### Opción 3: Widget Flotante (Para Móvil)

```javascript
// Crear botón para activar modo lector
function activarModoLector() {
    const isActive = document.body.classList.toggle('modo-lector-activo');
    
    if (isActive) {
        document.getElementById('lectorCodigoBarras').focus();
        mostrarAlertaExito('📱 Modo lector activado. Acerca el código.');
    }
}

// En venta-container, agregar botón:
// <button class="btn-sm" onclick="activarModoLector()">📱 Lector</button>

// Evento de escaneo
document.getElementById('lectorCodigoBarras')?.addEventListener('change', (e) => {
    const codigo = e.target.value;
    const producto = db.obtenerProductoByCodigo(codigo);
    
    if (producto && document.body.classList.contains('modo-lector-activo')) {
        seleccionarProductoVenta(producto);
        e.target.value = '';
        e.target.focus();
    }
});
```

## 📦 Formateos de Códigos Comunes

Los códigos varían según el tipo:

```javascript
// EAN (European Article Number) - 13 dígitos
// Ejemplo: 5901234123457

// UPC (Universal Product Code) - 12 dígitos
// Ejemplo: 123456789012

// Code 128 - Alfanumérico
// Ejemplo: ABC-123-XYZ

// QR - Contenedor de datos
// Ejemplo: {"id": "prod-123", "nombre": "Producto"}
```

### Normalizar códigos escaneados:

```javascript
function normalizarCodigo(codigo) {
    // Remover espacios
    codigo = codigo.trim();
    
    // Convertir a mayúsculas
    codigo = codigo.toUpperCase();
    
    // Remover caracteres especiales si es necesario
    // codigo = codigo.replace(/[^a-zA-Z0-9\-]/g, '');
    
    return codigo;
}

// En lugar de comparar directamente:
const producto = db.obtenerProductoByCodigo(normalizarCodigo(codigoEscaneado));
```

## 🎯 Mejores Prácticas

### 1. Almacenar Códigos Correctamente en BD
```javascript
// Al crear producto, normalizar código:
const producto = {
    // ... otros datos
    codigo: normalizarCodigo(inputCodigo.value) || null
};
```

### 2. Validar Códigos Múltiples
```javascript
// Si el mismo producto tiene varios códigos
obtenerProductosByVariosCodigos(codigo) {
    // Buscar en código principal y alternos
    const datos = this.obtenerDatos();
    return datos.productos.find(p => 
        p.codigo === codigo || 
        (p.codigosAlternos && p.codigosAlternos.includes(codigo))
    );
}
```

### 3. Feedback Visual
```javascript
function escaneoExitoso() {
    // Sonido (opcional)
    const audio = new Audio('data:audio/wav;base64,...'); // beep
    audio.play();
    
    // Animación
    document.body.style.backgroundColor = '#ccffcc';
    setTimeout(() => {
        document.body.style.backgroundColor = 'white';
    }, 200);
}
```

### 4. Manejo de Errores
```javascript
let reintentos = 0;
const MAX_REINTENTOS = 2;

function procesarEscaneo(codigo) {
    const producto = db.obtenerProductoByCodigo(normalizarCodigo(codigo));
    
    if (!producto) {
        reintentos++;
        if (reintentos >= MAX_REINTENTOS) {
            mostrarAlertaExito('❌ Código no válido. Verifica la BD.');
            reintentos = 0;
        }
        return;
    }
    
    reintentos = 0;
    seleccionarProductoVenta(producto);
}
```

## 🚀 Instalación Rápida

Si usas lector simple USB, solo necesitas:

```bash
1. Conectar lector USB
2. Ejecutar Almacén Manager
3. Hacer clic en campo de búsqueda
4. Escanear código
5. El producto se selecciona automáticamente
```

## 📱 Para Móvil/Tablet

### Android
1. Instala app como PWA (ver README)
2. Conecta lector Bluetooth
3. Ahora funciona sin problemas

### iOS
- Lector Bluetooth compatible con iOS
- Funciona en Safari/PWA instalada
- Requiere iOS 14+

## 🔗 Recursos y Productos

### Lectores Recomendados
- [Honeywell Voyager 1200g](https://www.honeywellairports.com/) - USB, $30-40
- [Zebra DS3678](https://www.zebra.com/) - Industrial, $200-300
- [Genixpos BLR001](https://www.aliexpress.com/) - Bluetooth básico, $15-20

### Librerías útiles (futuro)
```javascript
// Para CodigoQR avanzado:
// https://github.com/LazarSoft/jsqrcode

// Para OCR (lectura de imagen):
// https://tesseract.projectnaptha.com/

// Para Sonido:
// https://github.com/goldfire/howler.js
```

## 🧪 Script de Prueba Completo

```javascript
// Copia todo esto en consola (F12) para probar:

const MODO_LECTOR_ACTIVO = true;

function simularEscaneo(codigo) {
    // Simula lo que haría un lector real
    const event = new KeyboardEvent('keypress', {
        key: 'Enter',
        code: 'Enter'
    });
    
    // Inyectar código (simular evento de entrada)
    const input = document.activeElement;
    if (input && input.type !== 'hidden') {
        input.value = codigo;
        input.dispatchEvent(new Event('input'));
        input.dispatchEvent(new Event('change'));
        input.dispatchEvent(event);
    }
}

// Probar:
// simularEscaneo('PROD-001');

console.log('Lector simulado cargado. Usa: simularEscaneo("CODIGO")');
```

## ⚠️ Problemas Comunes y Soluciones

### Problema: Código se escribe pero no se procesa
```javascript
// Solución: asegurar que el evento 'Enter' sea capturado
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        console.log('Enter detectado en:', e.target);
    }
});
```

### Problema: Lector Bluetooth no conecta
```javascript
// Solución: revisar Bluetooth del dispositivo
console.log('Dispositivos Bluetooth conectados:');
navigator.bluetooth.getDevices().then(devices => {
    console.log(devices);
});
```

### Problema: Código duplicado en BD
```javascript
// Solución: validar unicidad antes de guardar
function validarCodigoUnico(codigo) {
    const existente = db.obtenerProductoByCodigo(codigo);
    return !existente;
}
```

## 📞 Soporte

Para problemas específicos con tu lector, consulta:
- Manual del dispositivo
- Página del fabricante
- Foros de desarrollo: Stack Overflow

---

**¡Listo para integrar tu lector!** Con estos pasos, tu Almacén Manager estará listo para productividad máxima. 🚀
