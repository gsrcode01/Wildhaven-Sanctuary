from django.contrib import admin
from .models import Visitor


@admin.register(Visitor)
class VisitorAdmin(admin.ModelAdmin):
    list_display = ('Visitor_ID', 'Visitor_Name', 'Entry_Date', 'Contact_Number', 'Permit_Number')
    list_filter = ('Entry_Date',)
    search_fields = ('Visitor_Name', 'Permit_Number', 'Contact_Number')
    ordering = ('-Entry_Date',)
    date_hierarchy = 'Entry_Date'
