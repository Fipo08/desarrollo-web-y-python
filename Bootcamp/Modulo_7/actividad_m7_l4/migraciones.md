## Actividad 4 - Migraciones en Django

### 1. Preguntas teoricas

**Que es una migracion en Django?**
Es un archivo que Django genera automaticamente para poder sincronizar los cambios que haces en models.py con la base de datos. Básicamente traduce el codigo Python a instrucciones SQL para crear o modificar tablas.

**Que problema soluciona?**
Cuando modificas un modelo (agregas un campo, cambias el tipo, etc.) la base de datos no se actualiza sola. Las migraciones permiten llevar un registro de todos los cambios y aplicarlos de forma ordenada. Asi si trabajas con mas personas, todos pueden tener la misma estructura de BD.

**Por que no basta con modificar models.py?**
Porque models.py solo define la estructura en Python, pero la base de datos fisica (PostgreSQL, MySQL, etc.) tiene su propio esquema. Si solo cambias models.py sin migrar, Django va a buscar columnas que no existen en la BD y dara error.

### 2. Crear y aplicar migraciones

Agregue el campo isbn al modelo Article:

```python
isbn = models.CharField(max_length=20, blank=True, null=True)
```

Comandos que ejecute:

- **makemigrations**: crea el archivo de migracion con los cambios detectados en los modelos
- **migrate**: ejecuta las migraciones pendientes contra la base de datos
- **showmigrations**: muestra que migraciones estan aplicadas [X] y cuales pendientes [ ]

Para verificar que funcionó entre al shell y consulte los articulos con ISBN:

```python
from blog.models import Article
for a in Article.objects.all():
    print(a.id, a.title, a.isbn)
```

### 3. Eliminar y recrear migracion

Elimine el archivo 0002_alter_article_isbn.py y volvi a ejecutar makemigrations. Django recreo el mismo archivo porque el cambio seguia existiendo en models.py.

Al ejecutar migrate me dijo "No migrations to apply" porque la migracion ya estaba registrada como aplicada en la tabla django_migrations de la BD.

Si no aplicas una migracion pendiente el servidor te muestra una advertencia en la consola y al intentar usar el modelo te da error porque la columna no existe en la BD.

### 4. showmigrations

Muestra todas las migraciones del proyecto con [X] si estan aplicadas o [ ] si estan pendientes. Sirve para saber el estado actual de la BD antes de poner el proyecto en produccion.
