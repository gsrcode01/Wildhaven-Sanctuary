from django.contrib import admin
from .models import Animal


@admin.register(Animal)
class AnimalAdmin(admin.ModelAdmin):
    list_display = (
        'Animal_ID', 'Animal_Name', 'Species', 'Gender',
        'Age', 'Health_Status', 'Conservation_Status', 'Habitat', 'Date_Added'
    )
    list_filter = ('Health_Status', 'Gender', 'Conservation_Status', 'Species__Category')
    search_fields = ('Animal_Name', 'Species__Species_Name', 'Habitat__Location')
    ordering = ('Animal_Name',)
    autocomplete_fields = ['Species', 'Habitat']
