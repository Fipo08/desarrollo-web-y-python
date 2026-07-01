# Modulo 7 - Ecommerce

Sistema CRUD para gestion de productos y categorias desarrollado en Django.

## Tecnologias

- Python 3.13+
- Django 6.0+
- SQLite

## Instalacion

```bash
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

## Modelo de datos

**Categoria:**
- `name` (CharField, unique) — nombre de la categoria

**Producto:**
- `name` (CharField) — nombre del producto
- `description` (TextField) — descripcion opcional
- `price` (DecimalField) — precio, debe ser > 0
- `stock` (IntegerField) — unidades disponibles, no negativo
- `category` (ForeignKey a Category) — relacion muchos a uno
- `created_at` (DateTimeField) — fecha de creacion automatica

## Rutas

| Ruta | Vista | Metodo |
|------|-------|--------|
| `/` | Redireccion a /products/ | GET |
| `/products/` | listar (listado) | GET |
| `/products/create/` | crear | GET, POST |
| `/products/edit/<id>/` | editar | GET, POST |
| `/products/delete/<id>/` | eliminar | GET, POST |
| `/admin/` | admin | - |

## Mejoras aplicadas

- Validacion de stock (no negativo) y precio (> 0)
- Unicidad en nombres de categorias
- Admin personalizado con list_display, search_fields y list_filter
- Namespace de URLs (app_name = "products")
- Diseño responsive
- Indicador visual de stock bajo / sin stock
- Fecha de creacion visible en listado
