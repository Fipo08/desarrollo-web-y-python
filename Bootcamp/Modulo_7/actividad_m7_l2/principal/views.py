from django.shortcuts import render
from django.http import HttpResponse
from .models import Libro

def index(request):
    libros = Libro.objects.all()
    return render(request, 'index.html', {'libros': libros})
