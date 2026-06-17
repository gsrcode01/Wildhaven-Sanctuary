from rest_framework import viewsets
from rest_framework.filters import SearchFilter, OrderingFilter
from django_filters.rest_framework import DjangoFilterBackend
from .models import Animal
from .serializers import AnimalSerializer


class AnimalViewSet(viewsets.ModelViewSet):
    queryset = Animal.objects.select_related('Species', 'Habitat').all()
    serializer_class = AnimalSerializer
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    # Filter by exact field values
    filterset_fields = ['Health_Status', 'Gender', 'Conservation_Status',
                        'Species', 'Habitat']
    # Search by partial text match
    search_fields = [
        'Animal_Name',
        'Species__Species_Name',
        'Habitat__Location',
        'Health_Status',
    ]
    ordering_fields = ['Animal_Name', 'Age', 'Health_Status', 'Date_Added']
    ordering = ['Animal_Name']
