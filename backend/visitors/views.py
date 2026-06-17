from rest_framework import viewsets
from rest_framework.filters import SearchFilter, OrderingFilter
from django_filters.rest_framework import DjangoFilterBackend
from .models import Visitor
from .serializers import VisitorSerializer


class VisitorViewSet(viewsets.ModelViewSet):
    queryset = Visitor.objects.all()
    serializer_class = VisitorSerializer
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_fields = ['Entry_Date']
    search_fields = ['Visitor_Name', 'Permit_Number', 'Contact_Number']
    ordering_fields = ['Visitor_Name', 'Entry_Date']
    ordering = ['-Entry_Date']
