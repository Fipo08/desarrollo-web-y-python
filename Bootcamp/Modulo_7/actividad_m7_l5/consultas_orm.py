import os, sys, django
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from books.models import Book
from django.db.models import Count
from django.db import connection

# 1. RECUPERACION DE REGISTROS

print("=== 1a. Todos los libros ===")
for l in Book.objects.all():
    print(f"{l.id} | {l.title} | {l.author} | {l.pages} pag")

print("\n=== 1b. Libros de Gabriel Garcia Marquez ===")
for l in Book.objects.filter(author="Gabriel Garcia Marquez"):
    print(f"{l.id} | {l.title} | {l.pages} pag | Disponible: {l.available}")

print("\n=== 1c. Libros con mas de 200 paginas ===")
for l in Book.objects.filter(pages__gt=200):
    print(f"{l.id} | {l.title} | {l.author} | {l.pages} pag")

# 2. FILTROS Y EXCLUSIONES

print("\n=== 2a. Solo libros disponibles ===")
for l in Book.objects.filter(available=True):
    print(f"{l.id} | {l.title} | {l.author}")

print("\n=== 2b. Excluyendo los de menos de 100 paginas ===")
for l in Book.objects.exclude(pages__lt=100):
    print(f"{l.id} | {l.title} | {l.author} | {l.pages} pag")

# 3. CONSULTAS SQL PERSONALIZADAS

print("\n=== 3a. Consulta raw() ordenada por titulo ===")
for l in Book.objects.raw("SELECT * FROM books_book ORDER BY title"):
    print(f"{l.id} | {l.title} | {l.author} | {l.pages} pag")

print("\n=== 3b. Conteo por autor con cursor() ===")
with connection.cursor() as cursor:
    cursor.execute("SELECT author, COUNT(*) as total FROM books_book GROUP BY author ORDER BY total DESC")
    for autor, total in cursor.fetchall():
        print(f"{autor}: {total} libro(s)")

# 4. CAMPOS ESPECIFICOS Y ANOTACIONES

print("\n=== 4a. Solo titulos (values) ===")
for l in Book.objects.values('title'):
    print(f"- {l['title']}")

print("\n=== 4b. Conteo por autor (annotate) ===")
for a in Book.objects.values('author').annotate(total=Count('id')).order_by('-total'):
    print(f"{a['author']}: {a['total']} libro(s)")
