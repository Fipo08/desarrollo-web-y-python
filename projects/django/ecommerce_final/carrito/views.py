from django.shortcuts import render, redirect, get_object_or_404
from django.contrib import messages
from catalogo.models import Producto
from pedidos.models import Pedido, PedidoDetalle

def ver_carrito(request):
    carrito = request.session.get('carrito', {})
    items = []
    total = 0
    for producto_id, cantidad in carrito.items():
        producto = get_object_or_404(Producto, pk=producto_id)
        subtotal = producto.precio * cantidad
        total += subtotal
        items.append({
            'producto': producto,
            'cantidad': cantidad,
            'subtotal': subtotal,
        })
    return render(request, 'carrito/carrito.html', {'items': items, 'total': total})

def agregar_al_carrito(request, producto_id):
    producto = get_object_or_404(Producto, pk=producto_id)
    carrito = request.session.get('carrito', {})

    cantidad_actual = carrito.get(str(producto_id), 0)
    if cantidad_actual >= producto.stock:
        messages.error(request, f'Solo hay {producto.stock} unidades disponibles de "{producto.nombre}".')
        return redirect(request.META.get('HTTP_REFERER', '/catalogo/'))

    carrito[str(producto_id)] = cantidad_actual + 1
    request.session['carrito'] = carrito
    messages.success(request, f'"{producto.nombre}" agregado al carrito.')
    return redirect(request.META.get('HTTP_REFERER', '/catalogo/'))

def actualizar_carrito(request):
    if request.method == 'POST':
        carrito = request.session.get('carrito', {})
        for key in list(carrito.keys()):
            nueva_cantidad = request.POST.get(f'cantidad_{key}')
            if nueva_cantidad is not None:
                try:
                    cantidad = int(nueva_cantidad)
                    producto = get_object_or_404(Producto, pk=key)
                    if cantidad <= 0:
                        del carrito[key]
                    elif cantidad > producto.stock:
                        messages.error(request, f'Solo hay {producto.stock} unidades disponibles de "{producto.nombre}".')
                    else:
                        carrito[key] = cantidad
                except (ValueError, TypeError):
                    pass
        request.session['carrito'] = carrito
        messages.success(request, 'Carrito actualizado.')
    return redirect('ver_carrito')

def eliminar_del_carrito(request, producto_id):
    carrito = request.session.get('carrito', {})
    if str(producto_id) in carrito:
        producto = get_object_or_404(Producto, pk=producto_id)
        del carrito[str(producto_id)]
        request.session['carrito'] = carrito
        messages.success(request, f'"{producto.nombre}" eliminado del carrito.')
    return redirect('ver_carrito')

def checkout(request):
    if not request.user.is_authenticated:
        messages.warning(request, 'Debes iniciar sesión para confirmar la compra.')
        return redirect(f'/login/?next=/carrito/')

    carrito = request.session.get('carrito', {})
    if not carrito:
        messages.warning(request, 'Tu carrito está vacío.')
        return redirect('ver_carrito')

    items_validos = []
    total = 0
    error = False

    for producto_id, cantidad in carrito.items():
        producto = get_object_or_404(Producto, pk=producto_id)
        if cantidad > producto.stock:
            messages.error(request, f'"{producto.nombre}" no tiene suficiente stock disponible.')
            error = True
            continue
        subtotal = producto.precio * cantidad
        total += subtotal
        items_validos.append((producto, cantidad, subtotal))

    if error and not items_validos:
        return redirect('ver_carrito')

    pedido = Pedido.objects.create(
        usuario=request.user,
        total=total,
        estado='COMPLETADO',
    )

    for producto, cantidad, subtotal in items_validos:
        PedidoDetalle.objects.create(
            pedido=pedido,
            producto=producto,
            cantidad=cantidad,
            precio_unitario=producto.precio,
            subtotal=subtotal,
        )
        producto.stock -= cantidad
        producto.save()

    request.session['carrito'] = {}
    messages.success(request, '¡Compra realizada con éxito!')
    return redirect('detalle_pedido', pk=pedido.id)
