import re
from django.db import models
from django.core.exceptions import ValidationError


def validate_contact_number(value):
    """Accept 10–15 digit phone numbers, optionally with leading +."""
    cleaned = re.sub(r'[\s\-\(\)]', '', value)
    if not re.match(r'^\+?\d{10,15}$', cleaned):
        raise ValidationError(
            'Enter a valid contact number (10–15 digits, optionally starting with +).'
        )


class Visitor(models.Model):
    Visitor_ID = models.AutoField(primary_key=True)
    Visitor_Name = models.CharField(max_length=200)
    Entry_Date = models.DateField()
    Contact_Number = models.CharField(
        max_length=20,
        validators=[validate_contact_number]
    )
    Permit_Number = models.CharField(max_length=100, unique=True)

    class Meta:
        db_table = 'visitors'
        verbose_name = 'Visitor'
        verbose_name_plural = 'Visitors'
        ordering = ['-Entry_Date']

    def __str__(self):
        return f'{self.Visitor_Name} — Permit: {self.Permit_Number}'
