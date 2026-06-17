import re
from django.db import models
from django.core.exceptions import ValidationError


def validate_contact_number(value):
    """Accept 10-digit numbers, optionally prefixed with + and country code."""
    cleaned = re.sub(r'[\s\-\(\)]', '', value)
    if not re.match(r'^\+?\d{10,15}$', cleaned):
        raise ValidationError(
            'Enter a valid contact number (10–15 digits, optionally starting with +).'
        )


class Staff(models.Model):
    ROLE_CHOICES = [
        ('Ranger', 'Ranger'),
        ('Veterinarian', 'Veterinarian'),
        ('Guide', 'Guide'),
        ('Manager', 'Manager'),
        ('Caretaker', 'Caretaker'),
    ]

    SHIFT_CHOICES = [
        ('Morning', 'Morning'),
        ('Afternoon', 'Afternoon'),
        ('Evening', 'Evening'),
        ('Night', 'Night'),
        ('Rotating', 'Rotating'),
    ]

    Staff_ID = models.AutoField(primary_key=True)
    Staff_Name = models.CharField(max_length=200)
    Role = models.CharField(max_length=50, choices=ROLE_CHOICES)
    Contact_Number = models.CharField(
        max_length=20,
        validators=[validate_contact_number]
    )
    Shift_Timing = models.CharField(max_length=50, choices=SHIFT_CHOICES)

    class Meta:
        db_table = 'staff'
        verbose_name = 'Staff Member'
        verbose_name_plural = 'Staff'
        ordering = ['Staff_Name']

    def __str__(self):
        return f'{self.Staff_Name} ({self.Role})'
