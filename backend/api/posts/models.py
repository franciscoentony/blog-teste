from django.db import models

# Create your models here.
class Post(models.Model):
    titulo = models.TextField(max_length=60)
    categoria = models.TextField(max_length=20)
    autor = models.TextField()
    data = models.DateField()
    descricao = models.TextField()