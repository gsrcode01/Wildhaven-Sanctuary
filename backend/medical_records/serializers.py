from django.utils import timezone
from rest_framework import serializers
from .models import MedicalRecord
from animals.serializers import AnimalSerializer


class MedicalRecordSerializer(serializers.ModelSerializer):
    Animal_detail = AnimalSerializer(source='Animal', read_only=True)

    class Meta:
        model = MedicalRecord
        fields = [
            'Record_ID', 'Animal', 'Animal_detail',
            'Disease', 'Treatment', 'Treatment_Date', 'Veterinarian_Name',
        ]
        extra_kwargs = {
            'Animal': {'write_only': True},
        }

    def validate_Treatment_Date(self, value):
        if value > timezone.now().date():
            raise serializers.ValidationError('Treatment date cannot be in the future.')
        return value
