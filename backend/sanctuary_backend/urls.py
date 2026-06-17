"""
sanctuary_backend URL Configuration
"""
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/animals/', include('animals.urls')),
    path('api/species/', include('species.urls')),
    path('api/habitats/', include('habitats.urls')),
    path('api/staff/', include('staff.urls')),
    path('api/visitors/', include('visitors.urls')),
    path('api/medical-records/', include('medical_records.urls')),
]

# Admin site branding
admin.site.site_header = '🐾 Wildlife Sanctuary Admin'
admin.site.site_title = 'Wildlife Sanctuary DBMS'
admin.site.index_title = 'Database Management'
