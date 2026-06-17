from rest_framework import viewsets
from rest_framework.filters import SearchFilter, OrderingFilter
from .models import Habitat
from .serializers import HabitatSerializer


class HabitatViewSet(viewsets.ModelViewSet):
    queryset = Habitat.objects.all()
    serializer_class = HabitatSerializer
    filter_backends = [SearchFilter, OrderingFilter]
    search_fields = ['Location', 'Habitat_Type']
    ordering_fields = ['Habitat_Type', 'Area_Size', 'Location']
    ordering = ['Habitat_Type']
