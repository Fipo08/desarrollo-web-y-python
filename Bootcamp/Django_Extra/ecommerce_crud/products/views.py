from django.shortcuts import render, redirect, get_object_or_404
from django.contrib import messages
from .models import Product
from .forms import ProductForm


def listar(request):
    products = Product.objects.select_related('category').all()
    return render(request, 'products/listar.html', {'products': products})


def crear(request):
    if request.method == 'POST':
        form = ProductForm(request.POST)
        if form.is_valid():
            form.save()
            messages.success(request, 'Producto creado correctamente')
            return redirect('listar')
    else:
        form = ProductForm()
    return render(request, 'products/formulario.html', {'form': form, 'titulo': 'Crear producto'})


def editar(request, id):
    product = get_object_or_404(Product, id=id)
    if request.method == 'POST':
        form = ProductForm(request.POST, instance=product)
        if form.is_valid():
            form.save()
            messages.success(request, 'Producto actualizado correctamente')
            return redirect('listar')
    else:
        form = ProductForm(instance=product)
    return render(request, 'products/formulario.html', {'form': form, 'titulo': 'Editar producto'})


def eliminar(request, id):
    product = get_object_or_404(Product, id=id)
    if request.method == 'POST':
        product.delete()
        messages.success(request, f'Producto "{product.name}" eliminado')
        return redirect('listar')
    return render(request, 'products/confirmar.html', {'product': product})
