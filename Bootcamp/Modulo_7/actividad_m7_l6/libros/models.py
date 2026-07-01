from django.db import models


class Book(models.Model):
    title = models.CharField('titulo', max_length=200)
    author = models.CharField('autor', max_length=100)
    pages = models.IntegerField('paginas')
    available = models.BooleanField('disponible', default=True)
    published_date = models.DateField('fecha de publicacion', null=True, blank=True)

    def __str__(self):
        return self.title

    class Meta:
        ordering = ['title']
