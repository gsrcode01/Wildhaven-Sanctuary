from django.contrib import admin
from .models import Habitat


@admin.register(Habitat)
class HabitatAdmin(admin.ModelAdmin):
    list_display = ('Habitat_ID', 'Location', 'Habitat_Type', 'Area_Size')
    list_filter = ('Habitat_Type',)
    search_fields = ('Location',)
    ordering = ('Habitat_Type',)
