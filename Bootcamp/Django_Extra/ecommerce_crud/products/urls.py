from django.urls import path
from . import views

app_name = 'products'

urlpatterns = [
    path('', views.listar, name='listar'),
    path('create/', views.crear, name='crear'),
    path('edit/<int:id>/', views.editar, name='editar'),
    path('delete/<int:id>/', views.eliminar, name='eliminar'),
]
