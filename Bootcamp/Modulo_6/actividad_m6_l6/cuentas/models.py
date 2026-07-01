from django.db import models
from django.contrib.auth.models import User

class Profile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    telefono = models.CharField(max_length=20, blank=True)
    departamento = models.CharField(max_length=100, blank=True)
    fecha_contratacion = models.DateField(null=True, blank=True)

    def __str__(self):
        return f"Perfil de {self.user.username}"
