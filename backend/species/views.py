from rest_framework import viewsets
from rest_framework.filters import SearchFilter, OrderingFilter
from .models import Species
from .serializers import SpeciesSerializer


class SpeciesViewSet(viewsets.ModelViewSet):
    queryset = Species.objects.all()
    serializer_class = SpeciesSerializer
    filter_backends = [SearchFilter, OrderingFilter]
    search_fields = ['Species_Name', 'Category', 'Endangered_Level']
    ordering_fields = ['Species_Name', 'Category', 'Endangered_Level']
    ordering = ['Species_Name']
