from django.contrib import admin
from .models import MedicalRecord


@admin.register(MedicalRecord)
class MedicalRecordAdmin(admin.ModelAdmin):
    list_display = (
        'Record_ID', 'Animal', 'Disease', 'Treatment_Date', 'Veterinarian_Name'
    )
    list_filter = ('Treatment_Date', 'Veterinarian_Name')
    search_fields = ('Animal__Animal_Name', 'Disease', 'Treatment', 'Veterinarian_Name')
    ordering = ('-Treatment_Date',)
    date_hierarchy = 'Treatment_Date'
    autocomplete_fields = ['Animal']
