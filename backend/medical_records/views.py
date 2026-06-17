from rest_framework import viewsets
from rest_framework.filters import SearchFilter, OrderingFilter
from django_filters.rest_framework import DjangoFilterBackend
from .models import MedicalRecord
from .serializers import MedicalRecordSerializer


class MedicalRecordViewSet(viewsets.ModelViewSet):
    queryset = MedicalRecord.objects.select_related('Animal').all()
    serializer_class = MedicalRecordSerializer
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_fields = ['Animal', 'Treatment_Date']
    search_fields = [
        'Disease', 'Treatment', 'Veterinarian_Name',
        'Animal__Animal_Name',
    ]
    ordering_fields = ['Treatment_Date', 'Animal__Animal_Name', 'Veterinarian_Name']
    ordering = ['-Treatment_Date']
