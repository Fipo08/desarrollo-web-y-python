## Actividad 7 - Apps Preinstaladas en Django

### 1. Que son las aplicaciones preinstaladas

Son apps que Django trae por defecto en cada proyecto nuevo. Vienen incluidas en settings.py dentro de INSTALLED_APPS y cubren funcionalidades basicas como administracion, autenticacion, sesiones, etc. No tienes que escribirlas tu, solo activarlas.

Se declaran en el archivo config/settings.py del proyecto, en la lista INSTALLED_APPS:

```python
INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
]
```

**Que hace cada una:**

- **django.contrib.admin** - Genera el panel de administracion automatico. Desde ahi puedes gestionar usuarios, grupos y cualquier modelo que registres. Muy util para hacer CRUD sin tener que escribir vistas.

- **django.contrib.auth** - Maneja todo el sistema de autenticacion: usuarios, grupos, permisos, sesiones de login. Tiene modelos como User, Group y Permission.

- **django.contrib.contenttypes** - Framework que permite asociar objetos de diferentes modelos entre si de forma generica. Lo usa internamente auth para los permisos y otras apps.

- **django.contrib.sessions** - Permite mantener informacion entre solicitudes HTTP. Cada visitante tiene un session_id unico y se puede guardar data en el servidor.

- **django.contrib.messages** - Sistema de mensajes flash para mostrar notificaciones al usuario despues de acciones como guardar o eliminar.

- **django.contrib.staticfiles** - Facilita la gestion de archivos estaticos (CSS, JS, imagenes). Cuando desarrollas sirve los archivos automaticamente, en produccion ayuda a recolectarlos.

### 2. Interaccion con modelos preinstalados

Abri el shell con python manage.py shell y ejecute:

```python
from django.contrib.auth.models import User, Group
from django.contrib.sessions.models import Session
from django.contrib.contenttypes.models import ContentType

# Crear usuario normal
u = User.objects.create_user('carlos', 'carlos@mail.com', 'pass123')

# Crear grupo y asignar
g = Group.objects.create(name='Estudiantes')
u.groups.add(g)

# Consultar sesiones
Session.objects.all()  # Devuelve 0 porque no hay sesiones activas aun
```

Las sesiones aparecen vacias porque solo se crean cuando alguien inicia sesion en el navegador. Los usuarios y grupos se almacenan en la BD como cualquier modelo.

ContentTypes registrados:
- admin.logentry
- auth.group
- auth.permission
- auth.user
- contenttypes.contenttype
- sessions.session

### 3. Admin

Cree un superusuario con:

```
python manage.py createsuperuser
Username: admin
Email: admin@example.com
Password: admin123
```

Ingrese a http://localhost:8000/admin y se ve el panel con los modelos:
- Groups y Users en Authentication and Authorization
- No se ven Sessions ni ContentTypes porque no estan registrados

### 4. Reflexion

**App mas importante:** diria que django.contrib.auth porque sin autenticacion no puedes tener usuarios, ni permisos, ni perfiles. La mayoria de las aplicaciones web necesitan gestionar quien accede a que. Ademas viene con todo listo para usar, desde el modelo User hasta los decoradores como @login_required.

**Que me llamo la atencion:** que Django ya traiga un panel de administracion completo sin tener que escribir nada. Con solo crear el proyecto y migrar ya tienes un CRUD funcional para usuarios y grupos. Es bastante practico para prototipos y para que el equipo no tecnico pueda gestionar datos.

### Captura

captura_admin.png
