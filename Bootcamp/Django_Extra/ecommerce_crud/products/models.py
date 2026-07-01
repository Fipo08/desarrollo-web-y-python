from django.db import models


class Category(models.Model):
    name = models.CharField(max_length=100, unique=True)

    class Meta:
        verbose_name = 'categoria'
        verbose_name_plural = 'categorias'
        ordering = ['name']

    def __str__(self):
        return self.name


class Product(models.Model):
    name = models.CharField('nombre', max_length=200)
    description = models.TextField('descripcion', blank=True)
    price = models.DecimalField('precio', max_digits=10, decimal_places=2)
    stock = models.IntegerField('stock', default=0)
    category = models.ForeignKey(Category, on_delete=models.CASCADE, verbose_name='categoria')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = 'producto'
        verbose_name_plural = 'productos'
        ordering = ['-created_at']

    def __str__(self):
        return self.name
