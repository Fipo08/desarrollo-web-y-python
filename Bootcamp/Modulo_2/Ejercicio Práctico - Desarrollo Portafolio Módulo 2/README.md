# FipoTechPro Solutions – Ecommerce MVP

**FipoTechPro Solutions** ofrece un catálogo de servicios informáticos profesionales en un único 
sitio de una sola página. El MVP utiliza HTML5 semántico, Bootstrap 5 y JavaScript puro para 
mostrar cómo montar un mini‑ecommerce con carrito persistente.

> ⚠️ El proyecto se entrega dentro del repositorio de GitHub `github.com/karlipeH/portafoliov0`
> y corresponde al contenido de la carpeta `Ejercicio Práctico - Desarrollo Portafolio Módulo 2`.

## 🗂 Estructura del proyecto

```
Ejercicio Práctico - Desarrollo Portafolio Módulo 2/
├── index.html                # Página única (home + catálogo + carrito + contacto)
├── assets/
│   ├── css/styles.css        # Estilos personalizados (tema Dark Tech)
│   ├── js/script.js          # Lógica del catálogo y carrito
│   └── img/                  # Imágenes de servicios (PNG locales)
├── data/productos.json       # Lista de servicios con precios en CLP
├── .gitignore
├── README.md                 # Este documento
├── CAMBIOS_REALIZADOS.md     # Registro de modificaciones importantes
└── FipoTechPro-Solutions-Ecommerce-MVP.zip  # Archivo comprimido de entrega
```

## 💡 Funcionalidades principales

- Listado dinámico de servicios extraídos de `data/productos.json`
- Modal para ver detalles de cada servicio
- Carrito con añadir/retirar, modificación de cantidades y cálculo de IVA 19%
- Sidebar lateral persistente que muestra resumen del carrito con controles de cantidad (+/-), eliminar productos, y botones para pagar o vaciar
- Persistencia del carrito en `localStorage`
- Formato de moneda CLP con `toLocaleString('es-CL')`
- Navegación interna entre secciones (no hay páginas separadas)
- Diseño responsive adaptado a móviles, tablets y desktops

## 💰 Moneda y precios

Todos los valores están expresados en **CLP (Peso chileno)**. Los precios usados son realistas y 
aproximados a tarifas tecnológicas en Santiago:

| Servicio                         | Precio CLP     |
|----------------------------------|----------------|
| Limpieza profunda de equipo      | 30 000         |
| Formateo e instalación de SO     | 45 000         |
| Instalación de antivirus         | 20 000         |
| Recuperación de datos            | 120 000        |
| Mantenimiento preventivo anual   | 100 000        |
| Instalación de hardware          | 35 000         |


## ⚙️ Dependencias y requisitos

- Navegador moderno con ES6 y `fetch` (Chrome, Firefox, Edge, Safari)
- Servidor HTTP local (recomendado `python -m http.server` o extensión Live Server)

### Iniciar servidor (ejemplo con Python)
```powershell
cd "Ejercicio Práctico - Desarrollo Portafolio Módulo 2"
python -m http.server 8000
# Abrir en el navegador: http://localhost:8000
```


## 📦 Versionado Git

El repositorio contiene varios commits significativos:  
1. Estructura inicial y HTML base  
2. Estilos CSS y tema Dark Tech  
3. Lógica de carrito y JSON  
4. Fusión en página única y cambio a CLP  
5. Uso de imágenes locales y ajustes finales




¡Gracias por revisar el MVP!  
FipoTechPro Solutions – Febrero 2026

### CSS Moderno
- Variables CSS (Custom Properties)
- Flexbox y CSS Grid
- Media Queries
- Pseudo-elementos (::before, ::after)
- Animaciones

### JavaScript ES6+
- Arrow functions
- Template literals
- Destructuring
- Async/Await
- Array methods (map, filter, find)

### UX/UI
- Diseño mobile-first
- Feedback visual (hover states, animaciones)
- Tokens de color consistentes
- Tipografía legible

---

## 📞 Contacto y Soporte

**FipoTechPro Solutions**
- Email: info@fipotechpro.com
- Teléfono: +56 9 1234 5678
- Ubicación: Santiago, Chile

---

## 📄 Licencia

Este proyecto es un MVP educativo desarrollado como ejercicio práctico de desarrollo web por Carlos Felipe Henriquez. 


**Desarrollado para FipoTechPro Solutions**
