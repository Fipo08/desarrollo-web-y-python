# Actividad N°3 - Desarrollo de Aplicacion Web con Django

**Nombre:** Carlos Felipe Henriquez Ancavil  
**Modulo:** Desarrollo de Aplicaciones Web con Python Django

---

## Implementacion

### 1. Principio DRY (Don't Repeat Yourself)

Se aplico DRY mediante una plantilla base (`base.html`) que contiene los elementos comunes del sitio:
- **Header**: encabezado con el titulo del sitio.
- **Navbar**: barra de navegacion con enlaces a Inicio y Contacto.
- **Footer**: pie de pagina.

Cada pagina extiende `base.html` usando bloques `{% block content %}`, evitando repetir codigo HTML.

### 2. Entorno virtual

El proyecto usa un entorno virtual (`.venv`) para aislar dependencias de Django.

### 3. Herencia de plantillas

Templates creados:

| Archivo | Descripcion |
|---------|-------------|
| `principal/templates/principal/base.html` | Plantilla base con header, navbar y footer |
| `principal/templates/principal/index.html` | Pagina de inicio que extiende base.html |
| `principal/templates/principal/contacto.html` | Pagina de contacto que extiende base.html |

Todas usan `{% extends "principal/base.html" %}` y `{% block content %}`.

### 4. Patron MTV

Se respeta el patron Model-Template-View:
- **Model**: modelos definidos en `models.py`.
- **Template**: archivos HTML en `templates/principal/`.
- **View**: logica en `views.py` que procesa peticiones y pasa datos a templates.

### 5. Formulario con validacion backend

Formulario `ContactoForm` con campos:
- **nombre**: texto obligatorio.
- **correo**: email obligatorio.
- **mensaje**: texto con validacion de minimo 10 caracteres via `clean_mensaje()`.

La validacion se realiza en el backend usando Django Forms. Los errores se muestran bajo cada campo.

### Estructura del proyecto

```
actividad_m6_l3/
├── .venv/
├── actividad_m6_l3.md
└── mi_sitio/
    ├── manage.py
    ├── db.sqlite3
    ├── mi_sitio/
    │   ├── __init__.py
    │   ├── settings.py
    │   ├── urls.py
    │   └── wsgi.py
    └── principal/
        ├── templates/
        │   └── principal/
        │       ├── base.html
        │       ├── index.html
        │       └── contacto.html
        ├── __init__.py
        ├── apps.py
        ├── forms.py
        ├── models.py
        ├── urls.py
        ├── views.py
        └── migrations/
```

### Como ejecutar

```bash
cd actividad_m6_l3\mi_sitio
..\.venv\Scripts\activate
python manage.py runserver
```

- `http://127.0.0.1:8000/` - pagina principal
- `http://127.0.0.1:8000/contacto/` - formulario de contacto
