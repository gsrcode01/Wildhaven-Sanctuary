from rest_framework import serializers
from .models import Animal
from species.serializers import SpeciesSerializer
from habitats.serializers import HabitatSerializer


class AnimalSerializer(serializers.ModelSerializer):
    # Nested read-only representation
    Species_detail = SpeciesSerializer(source='Species', read_only=True)
    Habitat_detail = HabitatSerializer(source='Habitat', read_only=True)

    class Meta:
        model = Animal
        fields = [
            'Animal_ID', 'Animal_Name', 'Species', 'Species_detail',
            'Gender', 'Age', 'Health_Status', 'Conservation_Status',
            'Habitat', 'Habitat_detail', 'Date_Added',
        ]

    def validate_Age(self, value):
        if value < 0:
            raise serializers.ValidationError('Age cannot be negative.')
        return value
