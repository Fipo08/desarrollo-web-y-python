from django.shortcuts import render
from django.contrib.auth.mixins import LoginRequiredMixin, PermissionRequiredMixin
from django.views.generic.base import TemplateView
from django.contrib.auth.models import User

class HomeView(TemplateView):
    template_name = 'cuentas/home.html'

class DashboardView(LoginRequiredMixin, TemplateView):
    template_name = 'cuentas/dashboard.html'
    login_url = '/login/'

class AdminDashboardView(LoginRequiredMixin, PermissionRequiredMixin, TemplateView):
    template_name = 'cuentas/admin_dashboard.html'
    permission_required = 'auth.view_user'
    login_url = '/login/'
    raise_exception = True

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context['usuarios'] = User.objects.all()
        return context
