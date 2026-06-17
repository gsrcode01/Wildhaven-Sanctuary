from django.contrib import admin
from .models import Staff


@admin.register(Staff)
class StaffAdmin(admin.ModelAdmin):
    list_display = ('Staff_ID', 'Staff_Name', 'Role', 'Contact_Number', 'Shift_Timing')
    list_filter = ('Role', 'Shift_Timing')
    search_fields = ('Staff_Name', 'Contact_Number')
    ordering = ('Staff_Name',)
