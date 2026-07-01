from django.contrib import admin
from .models import Pedido, PedidoDetalle

class PedidoDetalleInline(admin.TabularInline):
    model = PedidoDetalle
    extra = 0
    readonly_fields = ['producto', 'cantidad', 'precio_unitario', 'subtotal']

@admin.register(Pedido)
class PedidoAdmin(admin.ModelAdmin):
    list_display = ['id', 'usuario', 'fecha', 'estado', 'total']
    list_filter = ['estado']
    inlines = [PedidoDetalleInline]
