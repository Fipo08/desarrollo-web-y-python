from django.shortcuts import render, get_object_or_404
from .models import Producto, Categoria

def index(request):
    productos = Producto.objects.all()[:6]
    return render(request, 'catalogo/index.html', {'productos': productos})

def catalogo(request):
    categoria_id = request.GET.get('categoria')
    productos = Producto.objects.all()
    if categoria_id:
        productos = productos.filter(categoria_id=categoria_id)
    categorias = Categoria.objects.all()
    return render(request, 'catalogo/catalogo.html', {
        'productos': productos,
        'categorias': categorias,
        'categoria_activa': int(categoria_id) if categoria_id else None,
    })

def detalle_producto(request, pk):
    producto = get_object_or_404(Producto, pk=pk)
    return render(request, 'catalogo/detalle.html', {'producto': producto})
