
Esta aplicación es una versión reestructurada del e-commerce de consola del Módulo 3, implementada usando Programación Orientada a Objetos (POO) en Python. Incluye dos roles: ADMIN para gestionar el catálogo de productos y CLIENTE para navegar, buscar y comprar productos. Utiliza clases, herencia, composición, manejo de excepciones y lectura/escritura de archivos.

## Características
- **Roles**: ADMIN y CLIENTE con menús diferenciados.
- **Funcionalidades ADMIN**: Listar, crear, actualizar, eliminar productos; guardar catálogo.
- **Funcionalidades CLIENTE**: Ver catálogo, buscar, agregar al carrito, ver carrito, confirmar compra.
- **Manejo de errores**: Excepciones personalizadas y estándar para validaciones.
- **Persistencia**: Catálogo guardado en `catalogo.txt`, órdenes en `ordenes.txt`.

## Cómo ejecutar
1. Asegúrate de tener Python instalado.
2. Navega al directorio que contiene el archivo `ecommerce_oop.py`.
3. Ejecuta: `python ecommerce_oop.py`
4. Selecciona tu rol y sigue los menús.

## Estructura de clases
- `Producto`: Representa un producto.
- `Catalogo`: Gestiona la colección de productos.
- `Carrito`: Maneja los ítems del carrito de compras.
- `Usuario`: Clase base para usuarios.
- `Admin` y `Cliente`: Heredan de `Usuario` con comportamientos específicos.
- `Tienda`: Coordina la aplicación principal.