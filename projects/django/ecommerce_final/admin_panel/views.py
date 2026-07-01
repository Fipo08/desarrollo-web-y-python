from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.admin.views.decorators import staff_member_required
from django.contrib import messages
from catalogo.models import Producto
from catalogo.forms import ProductoForm

@staff_member_required
def lista_productos(request):
    productos = Producto.objects.all()
    return render(request, 'admin_panel/lista.html', {'productos': productos})

@staff_member_required
def crear_producto(request):
    if request.method == 'POST':
        form = ProductoForm(request.POST)
        if form.is_valid():
            form.save()
            messages.success(request, 'Producto creado correctamente.')
            return redirect('admin_lista')
    else:
        form = ProductoForm()
    return render(request, 'admin_panel/formulario.html', {'form': form, 'titulo': 'Nuevo Producto'})

@staff_member_required
def editar_producto(request, pk):
    producto = get_object_or_404(Producto, pk=pk)
    if request.method == 'POST':
        form = ProductoForm(request.POST, instance=producto)
        if form.is_valid():
            form.save()
            messages.success(request, 'Producto actualizado correctamente.')
            return redirect('admin_lista')
    else:
        form = ProductoForm(instance=producto)
    return render(request, 'admin_panel/formulario.html', {'form': form, 'titulo': 'Editar Producto'})

@staff_member_required
def eliminar_producto(request, pk):
    producto = get_object_or_404(Producto, pk=pk)
    if request.method == 'POST':
        producto.delete()
        messages.success(request, 'Producto eliminado correctamente.')
        return redirect('admin_lista')
    return render(request, 'admin_panel/confirmar_eliminar.html', {'producto': producto})
