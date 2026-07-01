# Introducción a Bases de Datos en Django

## 1. Bases de datos en Django

**¿Qué función cumple una base de datos dentro de una aplicación Django?**
La base de datos es el sistema de almacenamiento persistente de la aplicación. En Django se usa para guardar toda la información que maneja la aplicación: usuarios, contenidos, configuraciones, relaciones entre datos, etc. Sin la base de datos, los datos solo existirían en memoria y se perderían al reiniciar el servidor.

**¿Qué sistemas de bases de datos relacionales soporta Django por defecto?**
Django soporta oficialmente cuatro motores de bases de datos relacionales:
- SQLite
- PostgreSQL
- MySQL
- Oracle

También tiene soporte experimental o mediante paquetes externos para otros como Microsoft SQL Server o Firebird.

**¿Cuál es el motor de base de datos que se utiliza por defecto al crear un nuevo proyecto? ¿Por qué crees que es ese?**
El motor por defecto es SQLite. Creo que es así porque SQLite no requiere instalar ni configurar un servidor externo, funciona con un simple archivo local, lo que facilita empezar a desarrollar de inmediato sin tener que levantar servicios adicionales. Es perfecto para desarrollo local y pruebas.

## 2. ORM en Django

**¿Qué es un ORM y cómo se diferencia de escribir sentencias SQL manualmente?**
ORM significa Object-Relational Mapping (Mapeo Objeto-Relacional). Es una capa intermedia que permite trabajar con la base de datos usando objetos y métodos de Python en lugar de escribir consultas SQL directamente. En lugar de hacer `SELECT * FROM libro WHERE autor = 'Cervantes'`, escribes `Libro.objects.filter(autor='Cervantes')`. El ORM se encarga de traducir ese código Python al SQL correspondiente.

**Menciona al menos dos ventajas de usar el ORM de Django.**
1. **Productividad**: escribes menos código y es más legible. No necesitas recordar la sintaxis exacta de SQL para cada operación.
2. **Portabilidad**: el mismo código funciona en SQLite, PostgreSQL, MySQL u Oracle sin cambios. Si decides cambiar de base de datos, no tienes que reescribir todas las consultas.
3. **Seguridad**: el ORM maneja automáticamente la sanitización de datos, protegiendo contra inyección SQL.

**Explica qué significa que una clase modelo en Python represente una tabla en la base de datos.**
Cada clase que hereda de `models.Model` se convierte en una tabla dentro de la base de datos. Los atributos de la clase (como `titulo`, `autor`) se transforman en columnas de esa tabla, y cada instancia de la clase (objeto) es una fila o registro. Django deduce automáticamente los tipos de datos y las restricciones a partir de los campos definidos en Python.

## 3. Migraciones

**¿Qué son las migraciones en Django y por qué son importantes?**
Las migraciones son archivos que registran los cambios en la estructura de los modelos (tablas). Cada vez que agregas, modificas o eliminas un modelo o campo, Django genera una migración que describe ese cambio. Son importantes porque permiten versionar la estructura de la base de datos, compartir cambios entre desarrolladores y aplicarlos de forma controlada sin perder datos existentes.

**¿Qué comandos se utilizan para crear y aplicar migraciones?**
- `python manage.py makemigrations` — crea una nueva migración a partir de los cambios detectados en los modelos.
- `python manage.py migrate` — aplica las migraciones pendientes a la base de datos.

## 4. Consultas básicas con el ORM

Dado el modelo:

```python
class Libro(models.Model):
    titulo = models.CharField(max_length=100)
    autor = models.CharField(max_length=50)
    publicado = models.BooleanField(default=True)
```

**a) Obtener todos los libros**
```python
libros = Libro.objects.all()
```

**b) Filtrar los libros por autor igual a "Cervantes"**
```python
libros = Libro.objects.filter(autor="Cervantes")
```

**c) Obtener un libro específico por su id**
```python
libro = Libro.objects.get(id=1)
```
