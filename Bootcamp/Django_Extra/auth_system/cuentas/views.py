from django.contrib.auth.mixins import LoginRequiredMixin
from django.views.generic.base import TemplateView
from django.views.generic.edit import CreateView
from django.contrib.auth.forms import UserCreationForm
from django.urls import reverse_lazy
from django.contrib import messages

class HomeView(TemplateView):
    template_name = 'cuentas/home.html'

class DashboardView(LoginRequiredMixin, TemplateView):
    template_name = 'cuentas/dashboard.html'

class ProductosView(LoginRequiredMixin, TemplateView):
    template_name = 'cuentas/productos.html'

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context['productos'] = [
            {'nombre': 'Laptop Gamer', 'precio': '$899.990', 'stock': 12},
            {'nombre': 'Teclado Mecanico', 'precio': '$49.990', 'stock': 45},
            {'nombre': 'Mouse Inalambrico', 'precio': '$29.990', 'stock': 78},
            {'nombre': 'Monitor 27" 4K', 'precio': '$349.990', 'stock': 8},
            {'nombre': 'Auriculares Bluetooth', 'precio': '$59.990', 'stock': 34},
        ]
        return context

class RegisterView(CreateView):
    form_class = UserCreationForm
    template_name = 'cuentas/register.html'
    success_url = reverse_lazy('login')

    def form_valid(self, form):
        response = super().form_valid(form)
        messages.success(self.request, 'Cuenta creada correctamente. Ahora puedes iniciar sesion.')
        return response
