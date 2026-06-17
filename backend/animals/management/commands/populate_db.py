from django.core.management.base import BaseCommand
from django.utils import timezone
from datetime import timedelta
from species.models import Species
from habitats.models import Habitat
from animals.models import Animal
from staff.models import Staff
from visitors.models import Visitor
from medical_records.models import MedicalRecord


class Command(BaseCommand):
    help = 'Populate database with sample data for wildlife sanctuary'

    def handle(self, *args, **options):
        self.stdout.write('Creating sample data...\n')

        # Create Habitats
        self.stdout.write('Creating habitats...')
        habitats = [
            Habitat.objects.create(
                Habitat_Type='Forest',
                Location='North Forest Reserve',
                Area_Size=500.50
            ),
            Habitat.objects.create(
                Habitat_Type='Grassland',
                Location='Eastern Savanna Plain',
                Area_Size=1200.75
            ),
            Habitat.objects.create(
                Habitat_Type='Wetland',
                Location='Western Marshlands',
                Area_Size=350.25
            ),
            Habitat.objects.create(
                Habitat_Type='Mountain',
                Location='Alpine Peak Region',
                Area_Size=800.00
            ),
        ]
        self.stdout.write(self.style.SUCCESS(f'✓ Created {len(habitats)} habitats\n'))

        # Create Species
        self.stdout.write('Creating species...')
        species_data = [
            ('African Lion', 'Mammal', 'Vulnerable'),
            ('Indian Elephant', 'Mammal', 'Endangered'),
            ('Bengal Tiger', 'Mammal', 'Endangered'),
            ('Red Panda', 'Mammal', 'Vulnerable'),
            ('Black Eagle', 'Bird', 'Least Concern'),
            ('Indian Rhinoceros', 'Mammal', 'Vulnerable'),
            ('Indian Cobra', 'Reptile', 'Least Concern'),
        ]
        species_list = []
        for name, category, level in species_data:
            species, created = Species.objects.get_or_create(
                Species_Name=name,
                defaults={'Category': category, 'Endangered_Level': level}
            )
            species_list.append(species)
        self.stdout.write(self.style.SUCCESS(f'✓ Retrieved/created {len(species_list)} species\n'))

        # Create Animals
        self.stdout.write('Creating animals...')
        animals_data = [
            ('Simba', species_list[0], 'Male', 8, 'Healthy', habitats[1]),
            ('Nala', species_list[0], 'Female', 6, 'Healthy', habitats[1]),
            ('Dumbo', species_list[1], 'Male', 12, 'Healthy', habitats[0]),
            ('Priya', species_list[1], 'Female', 10, 'Recovering', habitats[0]),
            ('Sher Khan', species_list[2], 'Male', 5, 'Healthy', habitats[0]),
            ('Shanti', species_list[2], 'Female', 4, 'Injured', habitats[0]),
            ('Rusty', species_list[3], 'Male', 3, 'Healthy', habitats[3]),
            ('Scarlet', species_list[3], 'Female', 2, 'Healthy', habitats[3]),
            ('Rajah', species_list[4], 'Male', 7, 'Healthy', habitats[1]),
            ('Mohan', species_list[5], 'Male', 15, 'Healthy', habitats[0]),
        ]
        
        animals = []
        for name, species, gender, age, health, habitat in animals_data:
            animal = Animal.objects.create(
                Animal_Name=name,
                Species=species,
                Gender=gender,
                Age=age,
                Health_Status=health,
                Conservation_Status='Rescued' if health != 'Healthy' else 'Stable',
                Habitat=habitat
            )
            animals.append(animal)
        self.stdout.write(self.style.SUCCESS(f'✓ Created {len(animals)} animals\n'))

        # Create Staff
        self.stdout.write('Creating staff...')
        staff_data = [
            ('Dr. Raj Kumar', 'Veterinarian', '9876543210', 'Morning'),
            ('Priya Singh', 'Ranger', '9876543211', 'Afternoon'),
            ('Arjun Patel', 'Caretaker', '9876543212', 'Morning'),
            ('Dr. Meena Reddy', 'Veterinarian', '9876543213', 'Evening'),
            ('Vikram Sharma', 'Manager', '9876543214', 'Rotating'),
        ]
        
        staff_members = []
        for name, role, contact, shift in staff_data:
            staff = Staff.objects.create(
                Staff_Name=name,
                Role=role,
                Contact_Number=contact,
                Shift_Timing=shift
            )
            staff_members.append(staff)
        self.stdout.write(self.style.SUCCESS(f'✓ Created {len(staff_members)} staff members\n'))

        # Create Visitors
        self.stdout.write('Creating visitors...')
        visitor_data = [
            ('John Doe', '2025-03-01', '9111111111', 'PERMIT001'),
            ('Jane Smith', '2025-03-02', '9222222222', 'PERMIT002'),
            ('Rajesh Kumar', '2025-03-03', '9333333333', 'PERMIT003'),
            ('Priya Sharma', '2025-03-04', '9444444444', 'PERMIT004'),
            ('Ahmed Hassan', '2025-03-05', '9555555555', 'PERMIT005'),
        ]
        
        visitors = []
        for name, entry_date, contact, permit in visitor_data:
            visitor = Visitor.objects.create(
                Visitor_Name=name,
                Entry_Date=entry_date,
                Contact_Number=contact,
                Permit_Number=permit
            )
            visitors.append(visitor)
        self.stdout.write(self.style.SUCCESS(f'✓ Created {len(visitors)} visitors\n'))

        # Create Medical Records
        self.stdout.write('Creating medical records...')
        medical_records = [
            MedicalRecord.objects.create(
                Animal=animals[4],  # Sher Khan
                Treatment='Wound dressing and antibiotics',
                Disease='Injury from territorial fight',
                Treatment_Date=timezone.now().date(),
                Veterinarian_Name='Dr. Raj Kumar'
            ),
            MedicalRecord.objects.create(
                Animal=animals[5],  # Shanti
                Treatment='Pain medication and rest',
                Disease='Leg injury',
                Treatment_Date=timezone.now().date() - timedelta(days=10),
                Veterinarian_Name='Dr. Raj Kumar'
            ),
            MedicalRecord.objects.create(
                Animal=animals[3],  # Priya
                Treatment='Nutritional support',
                Disease='Recovery from respiratory infection',
                Treatment_Date=timezone.now().date() - timedelta(days=5),
                Veterinarian_Name='Dr. Meena Reddy'
            ),
        ]
        self.stdout.write(self.style.SUCCESS(f'✓ Created {len(medical_records)} medical records\n'))

        self.stdout.write(self.style.SUCCESS('\n✅ Database populated successfully!'))
        self.stdout.write('\nSample data includes:')
        self.stdout.write(f'  • {len(habitats)} Habitats')
        self.stdout.write(f'  • {len(species_list)} Species')
        self.stdout.write(f'  • {len(animals)} Animals')
        self.stdout.write(f'  • {len(staff_members)} Staff Members')
        self.stdout.write(f'  • {len(visitors)} Visitors')
        self.stdout.write(f'  • {len(medical_records)} Medical Records')
