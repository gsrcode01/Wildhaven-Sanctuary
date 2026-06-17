from django.db import models


class Habitat(models.Model):
    HABITAT_TYPE_CHOICES = [
        ('Forest', 'Forest'),
        ('Grassland', 'Grassland'),
        ('Wetland', 'Wetland'),
        ('Savanna', 'Savanna'),
        ('Desert', 'Desert'),
        ('Mountain', 'Mountain'),
        ('Coastal', 'Coastal'),
        ('Tropical', 'Tropical'),
    ]

    Habitat_ID = models.AutoField(primary_key=True)
    Habitat_Type = models.CharField(max_length=50, choices=HABITAT_TYPE_CHOICES)
    Location = models.CharField(max_length=300)
    Area_Size = models.DecimalField(
        max_digits=10, decimal_places=2, help_text='Area in hectares'
    )

    class Meta:
        db_table = 'habitats'
        verbose_name = 'Habitat'
        verbose_name_plural = 'Habitats'
        ordering = ['Habitat_Type']

    def __str__(self):
        return f'{self.Location} ({self.Habitat_Type})'
