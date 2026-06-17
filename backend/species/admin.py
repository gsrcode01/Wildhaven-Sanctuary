from django.contrib import admin
from .models import Species


@admin.register(Species)
class SpeciesAdmin(admin.ModelAdmin):
    list_display = ('Species_ID', 'Species_Name', 'Category', 'Endangered_Level')
    list_filter = ('Category', 'Endangered_Level')
    search_fields = ('Species_Name',)
    ordering = ('Species_Name',)
