from django.urls import path
from . import views

urlpatterns = [
    path('admin-panel/', views.lista_productos, name='admin_lista'),
    path('admin-panel/nuevo/', views.crear_producto, name='admin_crear'),
    path('admin-panel/<int:pk>/editar/', views.editar_producto, name='admin_editar'),
    path('admin-panel/<int:pk>/eliminar/', views.eliminar_producto, name='admin_eliminar'),
]
