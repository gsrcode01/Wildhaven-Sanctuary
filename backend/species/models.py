from django.db import models


class Species(models.Model):
    CATEGORY_CHOICES = [
        ('Mammal', 'Mammal'),
        ('Bird', 'Bird'),
        ('Reptile', 'Reptile'),
        ('Amphibian', 'Amphibian'),
        ('Fish', 'Fish'),
        ('Insect', 'Insect'),
    ]

    ENDANGERED_CHOICES = [
        ('Least Concern', 'Least Concern'),
        ('Near Threatened', 'Near Threatened'),
        ('Vulnerable', 'Vulnerable'),
        ('Endangered', 'Endangered'),
        ('Critically Endangered', 'Critically Endangered'),
        ('Extinct in Wild', 'Extinct in Wild'),
        ('Extinct', 'Extinct'),
    ]

    Species_ID = models.AutoField(primary_key=True)
    Species_Name = models.CharField(max_length=200, unique=True)
    Category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    Endangered_Level = models.CharField(
        max_length=50, choices=ENDANGERED_CHOICES, default='Least Concern'
    )

    class Meta:
        db_table = 'species'
        verbose_name = 'Species'
        verbose_name_plural = 'Species'
        ordering = ['Species_Name']

    def __str__(self):
        return f'{self.Species_Name} ({self.Category})'
