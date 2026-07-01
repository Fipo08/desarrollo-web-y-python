from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('catalogo.urls')),
    path('', include('carrito.urls')),
    path('', include('usuarios.urls')),
    path('', include('pedidos.urls')),
    path('', include('admin_panel.urls')),
]
