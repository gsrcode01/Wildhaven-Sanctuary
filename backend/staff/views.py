from rest_framework import viewsets
from rest_framework.filters import SearchFilter, OrderingFilter
from django_filters.rest_framework import DjangoFilterBackend
from .models import Staff
from .serializers import StaffSerializer


class StaffViewSet(viewsets.ModelViewSet):
    queryset = Staff.objects.all()
    serializer_class = StaffSerializer
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_fields = ['Role', 'Shift_Timing']
    search_fields = ['Staff_Name', 'Role', 'Contact_Number']
    ordering_fields = ['Staff_Name', 'Role', 'Shift_Timing']
    ordering = ['Staff_Name']
