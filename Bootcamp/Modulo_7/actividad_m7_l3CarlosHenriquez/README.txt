PROYECTO BLOG - DJANGO + POSTGRESQL
====================================

Pasos realizados:

1. LEVANTAR PROYECTO DJANGO
   - Se creo el proyecto con: python -m django startproject blog_project .
   - Se creo la app blog con: python manage.py startapp blog
   - Se anadio 'blog' a INSTALLED_APPS en settings.py

2. LEVANTAR BASE DE DATOS POSTGRESQL
   - Se inicializo el cluster con: initdb -D pgdata --username=postgres
   - Se configuro en el puerto 5434
   - Se inicio el servidor con: pg_ctl start -D pgdata
   - Se creo la base de datos: CREATE DATABASE blogdb;

3. CONFIGURAR ACCESO A BD EN SETTINGS.PY
   - Se configuro el diccionario DATABASES con engine postgresql,
     nombre de BD blogdb, usuario postgres, host localhost, puerto 5434.

4. CREAR MODELOS DE DATOS (blog/models.py)
   - Modelo Author: name, email (unico), bio, created_at
   - Modelo Article: title, content, published_date, updated_date,
     author (ForeignKey a Author)

5. MIGRACION DE DATOS
   - python manage.py makemigrations blog
   - python manage.py migrate

6. CONSULTAS ORM
   - Se crearon 2 autores y 3 articulos
   - Consultas realizadas:
     * Author.objects.all()
     * Article.objects.all()
     * Article.objects.filter(author__name='...')
     * Author.objects.count()
     * Article.objects.count()
     * Article.objects.latest('published_date')
     * Article.objects.select_related('author').all()

Tecnologias utilizadas:
- Python 3.13.3
- Django 6.0.2
- PostgreSQL 18.4
