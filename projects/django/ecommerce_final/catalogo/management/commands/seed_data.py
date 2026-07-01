from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from catalogo.models import Categoria, Producto
from pedidos.models import Pedido, PedidoDetalle

class Command(BaseCommand):
    help = 'Pobla la base de datos con datos de ejemplo del e-commerce'

    def handle(self, *args, **kwargs):
        self.stdout.write('Poblando base de datos...')

        cat_electronica, _ = Categoria.objects.get_or_create(
            nombre='Electrónica',
            defaults={'descripcion': 'Dispositivos electrónicos y gadgets.'}
        )
        cat_hogar, _ = Categoria.objects.get_or_create(
            nombre='Hogar',
            defaults={'descripcion': 'Artículos para el hogar y decoración.'}
        )
        cat_moda, _ = Categoria.objects.get_or_create(
            nombre='Moda',
            defaults={'descripcion': 'Ropa, accesorios y complementos.'}
        )

        productos_data = [
            ('Laptop Ultra', 'Laptop de 15 pulgadas con 16GB RAM y SSD 512GB.', 799000, cat_electronica, 5),
            ('Smartphone X', 'Teléfono inteligente con cámara triple y 128GB.', 399000, cat_electronica, 3),
            ('Cafetera Express', 'Cafetera de cápsulas con sistema automático.', 24990, cat_hogar, 20),
            ('Auriculares Wireless', 'Auriculares bluetooth con cancelación de ruido.', 89990, cat_electronica, 8),
            ('Mesa de Centro', 'Mesa de centro moderna de madera y metal.', 120000, cat_hogar, 15),
            ('Colcha King Size', 'Colcha suave para cama king size.', 39990, cat_hogar, 2),
            ('Jeans Clásicos', 'Jeans azul oscuro para uso diario.', 29990, cat_moda, 10),
            ('Camiseta Deportiva', 'Camiseta transpirable para entrenamiento.', 14990, cat_moda, 12),
            ('Cartera de Cuero', 'Cartera de cuero genuino con compartimentos.', 24990, cat_moda, 1),
            ('Lámpara de Pie', 'Lámpara LED para sala de estar.', 34990, cat_hogar, 9),
        ]

        for nombre, desc, precio, cat, stock in productos_data:
            Producto.objects.get_or_create(
                nombre=nombre,
                defaults={
                    'descripcion': desc,
                    'precio': precio,
                    'categoria': cat,
                    'stock': stock,
                }
            )

        admin_user, _ = User.objects.get_or_create(
            username='ana',
            defaults={'email': 'ana@tienda.com', 'is_staff': True}
        )
        if admin_user.check_password('') or not admin_user.has_usable_password():
            admin_user.set_password('admin123')
            admin_user.save()

        clientes_data = [
            ('carlos', 'carlos@cliente.com', 'cliente1'),
            ('laura', 'laura@cliente.com', 'cliente2'),
            ('marta', 'marta@cliente.com', 'cliente3'),
            ('sergio', 'sergio@cliente.com', 'cliente4'),
        ]
        for username, email, password in clientes_data:
            user, _ = User.objects.get_or_create(
                username=username,
                defaults={'email': email}
            )
            user.set_password(password)
            user.save()

        self.stdout.write(self.style.SUCCESS('Base de datos poblada correctamente.'))
        self.stdout.write('Credenciales de prueba:')
        self.stdout.write('  Admin: ana / admin123')
        self.stdout.write('  Cliente: carlos / cliente1')
