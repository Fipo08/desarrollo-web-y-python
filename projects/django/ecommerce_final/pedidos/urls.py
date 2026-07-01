from django.urls import path
from . import views

urlpatterns = [
    path('pedidos/', views.historial, name='historial'),
    path('pedidos/<int:pk>/', views.detalle_pedido, name='detalle_pedido'),
]
