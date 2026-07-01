def carrito_count(request):
    carrito = request.session.get('carrito', {})
    count = sum(carrito.values())
    return {'carrito_count': count}
