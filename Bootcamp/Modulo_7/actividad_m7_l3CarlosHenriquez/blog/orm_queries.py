import os
import sys

# Handle both direct execution and manage.py shell piping
try:
    __file__
except NameError:
    __file__ = os.path.join(os.getcwd(), 'dummy.py')

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'blog_project.settings')

import django
django.setup()

from blog.models import Author, Article

author1 = Author.objects.create(
    name='Carlos Henriquez',
    email='carlos.ejemplo@gmail.com',
    bio='Desarrollador y escritor de tecnologia.'
)
author2 = Author.objects.create(
    name='Maria Garcia',
    email='maria.ejemplo@gmail.com',
    bio='Periodista especializada en ciencia.'
)

Article.objects.create(
    title='Introduccion a Django',
    content='Django es un framework web de alto nivel para Python...',
    author=author1,
)
Article.objects.create(
    title='PostgreSQL vs MySQL',
    content='Comparativa entre dos motores de bases de datos...',
    author=author1,
)
Article.objects.create(
    title='Mi primer articulo en el blog',
    content='Bienvenidos a mi blog personal donde compartire mis experiencias...',
    author=author2,
)

print("=== AUTORES ===")
for a in Author.objects.all():
    print(f"ID: {a.id} | Nombre: {a.name} | Email: {a.email}")

print("\n=== ARTICULOS ===")
for art in Article.objects.all():
    print(f"ID: {art.id} | Titulo: {art.title} | Autor: {art.author.name}")

print("\n=== FILTRAR POR AUTOR ===")
for art in Article.objects.filter(author__name='Carlos Henriquez'):
    print(f"  - {art.title}")

print("\n=== CONTEO ===")
print(f"Autores: {Author.objects.count()}, Articulos: {Article.objects.count()}")

print("\n=== ARTICULO MAS RECIENTE ===")
latest = Article.objects.latest('published_date')
print(f"'{latest.title}' por {latest.author.name}")

print("\n=== SELECT RELATED ===")
for art in Article.objects.select_related('author').all():
    print(f"'{art.title}' -> {art.author.name} ({art.author.email})")
