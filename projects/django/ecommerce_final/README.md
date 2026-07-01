# E-Commerce Final - Módulo 8

Proyecto final del portafolio de desarrollo web. E-commerce desarrollado con Django.

## Requisitos

- Python 3.10+
- Django 6.0+

## Instalación y ejecución

```bash
python -m venv venv
# Windows: venv\Scripts\activate
# Linux/Mac: source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_data
python manage.py runserver
```

## Rutas principales

| Ruta | Descripción | Acceso |
|------|-------------|--------|
| `/` | Inicio con productos destacados | Público |
| `/catalogo/` | Catálogo completo con filtro por categoría | Público |
| `/catalogo/<id>/` | Detalle del producto | Público |
| `/carrito/` | Carrito de compras | Público |
| `/carrito/checkout/` | Confirmar compra | Requiere login |
| `/login/` | Iniciar sesión | Público |
| `/registro/` | Crear cuenta | Público |
| `/pedidos/` | Historial de pedidos | Requiere login |
| `/admin-panel/` | Administrar productos | Solo admin |

## Credenciales de prueba

- **Administrador:** `ana` / `admin123`
- **Cliente:** `carlos` / `cliente1`
