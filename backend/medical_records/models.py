from django.db import models
from django.utils import timezone
from django.core.exceptions import ValidationError
from animals.models import Animal


def validate_treatment_date_not_future(value):
    if value > timezone.now().date():
        raise ValidationError('Treatment date cannot be in the future.')


class MedicalRecord(models.Model):
    Record_ID = models.AutoField(primary_key=True)
    Animal = models.ForeignKey(
        Animal,
        on_delete=models.CASCADE,
        related_name='medical_records',
        db_column='Animal_ID'
    )
    Disease = models.CharField(max_length=300)
    Treatment = models.TextField()
    Treatment_Date = models.DateField(
        validators=[validate_treatment_date_not_future]
    )
    Veterinarian_Name = models.CharField(max_length=200)

    class Meta:
        db_table = 'medical_records'
        verbose_name = 'Medical Record'
        verbose_name_plural = 'Medical Records'
        ordering = ['-Treatment_Date']

    def __str__(self):
        return f'{self.Animal.Animal_Name} — {self.Disease} ({self.Treatment_Date})'
