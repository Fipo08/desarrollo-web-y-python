# Conexión a Base de Datos y Uso del ORM en Django

## 1. Conexión a PostgreSQL

### Instalación
```bash
pip install psycopg2-binary
```

### Crear la base de datos
```sql
CREATE DATABASE libreria;
```

### Configuración en settings.py
```python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': 'libreria',
        'USER': 'tu_usuario',
        'PASSWORD': 'tu_contraseña',
        'HOST': 'localhost',
        'PORT': '5432',
    }
}
```
> No poner las credenciales reales en la entrega

---

## 2. Modelo Libro

```python
from django.db import models

class Libro(models.Model):
    titulo = models.CharField(max_length=200)
    autor = models.CharField(max_length=100)
    fecha_publicacion = models.DateField()
    isbn = models.CharField(max_length=13, unique=True)
    disponible = models.BooleanField(default=True)

    def __str__(self):
        return self.titulo
```

**Clave primaria**: Django crea un id (AutoField) automáticamente como primary key.

**Clave primaria compuesta**: Django no deja hacer primary key compuesta de forma directa. Se puede simular con `unique_together` en Meta y Django igual agrega el id por defecto.

---

## 3. Migraciones

```bash
python manage.py makemigrations principal
```
Crea el archivo de migración con el modelo Libro.

```bash
python manage.py migrate
```
Ejecuta las migraciones y crea las tablas en la base de datos.

---

## 4. CRUD con el ORM

### Crear libro
```python
from principal.models import Libro
from datetime import date

libro = Libro.objects.create(
    titulo='Cien años de soledad',
    autor='Gabriel García Márquez',
    fecha_publicacion=date(1967, 6, 5),
    isbn='9788437604947',
    disponible=True
)
```

### Listar todos
```python
Libro.objects.all()
```

### Buscar por título
```python
Libro.objects.get(titulo='Cien años de soledad')
```

### Actualizar disponible
```python
libro = Libro.objects.get(titulo='Cien años de soledad')
libro.disponible = False
libro.save()
```

### Eliminar libro
```python
libro = Libro.objects.get(titulo='Don Quijote de la Mancha')
libro.delete()
```

---

## Estructura del proyecto

```
actividad_m7_l2/
├── config/
│   ├── __init__.py
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
├── principal/
│   ├── migrations/
│   │   └── 0001_initial.py
│   ├── __init__.py
│   ├── admin.py
│   ├── apps.py
│   └── models.py
├── manage.py
└── conexion_y_modelo.md
```
