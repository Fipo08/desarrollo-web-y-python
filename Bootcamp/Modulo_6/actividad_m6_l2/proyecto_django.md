# Instalación y Creación de un Proyecto Django

**Nombre:** Carlos Felipe Henríquez Ancavil  
**Módulo:** Desarrollo de Aplicaciones Web con Python Django  
**Actividad:** N° 2 – Instalación y Creación de un Proyecto Django  

---

## 1. Instalación en entorno virtual

### ¿Qué es pip?

pip es el gestor de paquetes oficial de Python. Permite instalar, actualizar y eliminar librerías y herramientas escritas en Python desde el repositorio PyPI (Python Package Index).

### Comandos ejecutados

```bash
# Crear el entorno virtual
python -m venv .venv

# Activar el entorno virtual (Windows)
.venv\Scripts\activate

# Instalar Django dentro del entorno virtual
pip install django
```

### ¿Qué ventajas ofrece instalar Django dentro de un entorno virtual?

1. **Aislamiento**: Cada proyecto tiene sus propias dependencias sin interferir con otros proyectos ni con el sistema operativo.
2. **Versiones específicas**: Se pueden tener distintas versiones de Django para distintos proyectos.
3. **Portabilidad**: Facilita compartir el proyecto, ya que las dependencias quedan registradas y se pueden replicar en otro equipo.
4. **Seguridad**: No se modifican paquetes del sistema, evitando conflictos con herramientas del SO.

---

## 2. Crear el proyecto

```bash
django-admin startproject mi_sitio
```

### Estructura generada por Django

```
mi_sitio/
├── manage.py
├── mi_sitio/
│   ├── __init__.py
│   ├── asgi.py
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
```

### Explicación de cada archivo

| Archivo | Propósito |
|---------|-----------|
| **manage.py** | Script de utilidad que permite interactuar con el proyecto Django desde la línea de comandos (ejecutar servidor, crear apps, migraciones, etc.). Es el punto de entrada principal para tareas administrativas. |
| **mi_sitio/__init__.py** | Archivo vacío que indica a Python que el directorio `mi_sitio/` debe tratarse como un paquete (módulo). Sin este archivo, Python no reconoce la carpeta como un paquete importable. |
| **mi_sitio/settings.py** | Archivo de configuración principal del proyecto. Contiene la configuración de la base de datos, apps instaladas, middleware, plantillas, archivos estáticos, etc. Es el corazón de la configuración de Django. |
| **mi_sitio/urls.py** | Define las rutas URL del proyecto. Aquí se mapean las URLs a las vistas correspondientes. Actúa como el "índice" de la aplicación web. |
| **mi_sitio/asgi.py** | Punto de entrada para servidores ASGI (Asynchronous Server Gateway Interface). Permite servir la aplicación Django de forma asíncrona, útil para WebSockets y protocolos en tiempo real. |
| **mi_sitio/wsgi.py** | Punto de entrada para servidores WSGI (Web Server Gateway Interface). Es la interfaz estándar para servir aplicaciones Django en producción con servidores como Gunicorn o uWSGI. |

---

## 3. Ejecutar el servidor

```bash
python manage.py runserver
```

### Resultado

El servidor de desarrollo se inicia en la dirección `http://127.0.0.1:8000/`. Al visitar esa URL en el navegador, se muestra la página de bienvenida de Django indicando que el proyecto se creó correctamente.

![Servidor Django funcionando](mi_sitio/captura_servidor.png)

---

## 4. Crear una aplicación

```bash
python manage.py startapp principal
```

### Diferencia entre proyecto y aplicación en Django

- **Proyecto**: Es el contenedor global que agrupa la configuración general, las URLs raíz y las aplicaciones. Un proyecto puede contener múltiples aplicaciones.
- **Aplicación**: Es un módulo independiente que cumple una funcionalidad específica (ej: blog, foro, tienda). Las apps son reutilizables y se pueden incluir en distintos proyectos.

### Carpetas generadas dentro de la app `principal`

```
principal/
├── __init__.py
├── admin.py
├── apps.py
├── migrations/
│   └── __init__.py
├── models.py
├── tests.py
└── views.py
```

**Explicación:**
- `__init__.py` – Marca la carpeta como un paquete de Python.
- `admin.py` – Configuración para el panel de administración de Django.
- `apps.py` – Configuración de la aplicación (nombre, etiqueta, etc.).
- `migrations/` – Contiene las migraciones de la base de datos (cambios en los modelos).
- `models.py` – Define los modelos de datos (estructura de las tablas en la base de datos).
- `tests.py` – Archivo para escribir pruebas unitarias de la aplicación.
- `views.py` – Contiene las vistas (lógica que procesa las peticiones HTTP y devuelve respuestas).

---

## 5. Configuración del proyecto

### Agregar la app a INSTALLED_APPS

En `mi_sitio/settings.py` se agregó `'principal'` a la lista `INSTALLED_APPS`:

```python
INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'principal',
]
```

### Crear vista en `principal/views.py`

```python
from django.http import HttpResponse

def index(request):
    return HttpResponse("¡Bienvenido a mi sitio!")
```

### Crear archivo `principal/urls.py`

```python
from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='index'),
]
```

### Configurar enrutamiento en `mi_sitio/urls.py`

```python
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('principal.urls')),
]
```

### Resultado final

Al ejecutar el servidor y visitar `http://127.0.0.1:8000/`, se muestra el mensaje **"¡Bienvenido a mi sitio!"**, confirmando que el enrutamiento y la vista funcionan correctamente.

---

## Resumen de comandos utilizados

| Comando | Descripción |
|---------|-------------|
| `python -m venv .venv` | Crear entorno virtual |
| `.venv\Scripts\activate` | Activar entorno virtual (Windows) |
| `pip install django` | Instalar Django |
| `django-admin startproject mi_sitio` | Crear proyecto Django |
| `python manage.py runserver` | Iniciar servidor de desarrollo |
| `python manage.py startapp principal` | Crear nueva aplicación |
