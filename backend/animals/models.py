from django.db import models
from django.core.validators import MinValueValidator
from species.models import Species
from habitats.models import Habitat


class Animal(models.Model):
    GENDER_CHOICES = [
        ('Male', 'Male'),
        ('Female', 'Female'),
        ('Unknown', 'Unknown'),
    ]

    HEALTH_STATUS_CHOICES = [
        ('Healthy', 'Healthy'),
        ('Recovering', 'Recovering'),
        ('Injured', 'Injured'),
        ('Critical', 'Critical'),
        ('Under Treatment', 'Under Treatment'),
    ]

    CONSERVATION_STATUS_CHOICES = [
        ('Stable', 'Stable'),
        ('Threatened', 'Threatened'),
        ('Endangered', 'Endangered'),
        ('Rescued', 'Rescued'),
        ('Released', 'Released'),
    ]

    Animal_ID = models.AutoField(primary_key=True)
    Animal_Name = models.CharField(max_length=200)
    Species = models.ForeignKey(
        Species,
        on_delete=models.PROTECT,
        related_name='animals',
        db_column='Species_ID'
    )
    Gender = models.CharField(max_length=10, choices=GENDER_CHOICES, default='Unknown')
    Age = models.IntegerField(
        validators=[MinValueValidator(0, message='Age cannot be negative.')],
        help_text='Age in years'
    )
    Health_Status = models.CharField(
        max_length=50, choices=HEALTH_STATUS_CHOICES, default='Healthy'
    )
    Conservation_Status = models.CharField(
        max_length=50, choices=CONSERVATION_STATUS_CHOICES, default='Stable'
    )
    Habitat = models.ForeignKey(
        Habitat,
        on_delete=models.PROTECT,
        related_name='animals',
        db_column='Habitat_ID'
    )
    Date_Added = models.DateField(auto_now_add=True)

    class Meta:
        db_table = 'animals'
        verbose_name = 'Animal'
        verbose_name_plural = 'Animals'
        ordering = ['Animal_Name']

    def __str__(self):
        return f'{self.Animal_Name} ({self.Species.Species_Name})'
