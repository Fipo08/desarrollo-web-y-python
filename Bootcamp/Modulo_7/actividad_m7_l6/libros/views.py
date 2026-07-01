from django.shortcuts import render, redirect, get_object_or_404
from .models import Book
from .forms import BookForm


def listar_libros(request):
    libros = Book.objects.all()
    return render(request, 'libros/listar_libros.html', {'libros': libros})


def crear_libro(request):
    if request.method == 'POST':
        form = BookForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect('listar_libros')
    else:
        form = BookForm()
    return render(request, 'libros/formulario_libro.html', {'form': form, 'accion': 'Crear'})


def editar_libro(request, id):
    libro = get_object_or_404(Book, id=id)
    if request.method == 'POST':
        form = BookForm(request.POST, instance=libro)
        if form.is_valid():
            form.save()
            return redirect('listar_libros')
    else:
        form = BookForm(instance=libro)
    return render(request, 'libros/formulario_libro.html', {'form': form, 'accion': 'Editar'})


def eliminar_libro(request, id):
    libro = get_object_or_404(Book, id=id)
    if request.method == 'POST':
        libro.delete()
        return redirect('listar_libros')
    return render(request, 'libros/confirmar_eliminacion.html', {'libro': libro})
