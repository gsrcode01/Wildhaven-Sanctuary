const db = require('../db');

async function populate() {
  console.log('Starting database seeding...');
  
  try {
    // Synchronize database tables
    await db.sync();

    // Temporarily disable foreign key constraints to allow table cleanup
    if (db.useMysql) {
      await db.execute('SET FOREIGN_KEY_CHECKS = 0');
    } else {
      await db.execute('PRAGMA foreign_keys = OFF');
    }

    // Clear any existing database records to prevent duplicate seeding
    await db.execute('DELETE FROM medical_records');
    await db.execute('DELETE FROM animals');
    await db.execute('DELETE FROM species');
    await db.execute('DELETE FROM habitats');
    await db.execute('DELETE FROM staff');
    await db.execute('DELETE FROM visitors');
    
    if (!db.useMysql) {
      await db.execute("DELETE FROM sqlite_sequence WHERE name IN ('species', 'habitats', 'animals', 'staff', 'visitors', 'medical_records')");
    } else {
      await db.execute('ALTER TABLE species AUTO_INCREMENT = 1');
      await db.execute('ALTER TABLE habitats AUTO_INCREMENT = 1');
      await db.execute('ALTER TABLE animals AUTO_INCREMENT = 1');
      await db.execute('ALTER TABLE staff AUTO_INCREMENT = 1');
      await db.execute('ALTER TABLE visitors AUTO_INCREMENT = 1');
      await db.execute('ALTER TABLE medical_records AUTO_INCREMENT = 1');
    }

    console.log('Cleared old database records successfully.');

    // Turn foreign key constraints back on
    if (db.useMysql) {
      await db.execute('SET FOREIGN_KEY_CHECKS = 1');
    } else {
      await db.execute('PRAGMA foreign_keys = ON');
    }

    // Seed habitat locations
    const h1 = await db.execute('INSERT INTO habitats (Habitat_Type, Location, Area_Size) VALUES (?, ?, ?)', ['Forest', 'North Forest Reserve', 500.50]);
    const h2 = await db.execute('INSERT INTO habitats (Habitat_Type, Location, Area_Size) VALUES (?, ?, ?)', ['Grassland', 'Eastern Savanna Plain', 1200.75]);
    const h3 = await db.execute('INSERT INTO habitats (Habitat_Type, Location, Area_Size) VALUES (?, ?, ?)', ['Wetland', 'Western Marshlands', 350.25]);
    const h4 = await db.execute('INSERT INTO habitats (Habitat_Type, Location, Area_Size) VALUES (?, ?, ?)', ['Mountain', 'Alpine Peak Region', 800.00]);
    const habitatIds = [h1.insertId, h2.insertId, h3.insertId, h4.insertId];
    console.log('Created habitats successfully.');

    // Seed species details
    const speciesData = [
      ['African Lion', 'Mammal', 'Vulnerable'],
      ['Indian Elephant', 'Mammal', 'Endangered'],
      ['Bengal Tiger', 'Mammal', 'Endangered'],
      ['Red Panda', 'Mammal', 'Vulnerable'],
      ['Black Eagle', 'Bird', 'Least Concern'],
      ['Indian Rhinoceros', 'Mammal', 'Vulnerable'],
      ['Indian Cobra', 'Reptile', 'Least Concern']
    ];
    const speciesIds = [];
    for (const spec of speciesData) {
      const res = await db.execute('INSERT INTO species (Species_Name, Category, Endangered_Level) VALUES (?, ?, ?)', spec);
      speciesIds.push(res.insertId);
    }
    console.log('Created species successfully.');

    // Seed resident animals
    const animalsData = [
      ['Simba', speciesIds[0], 'Male', 8, 'Healthy', 'Stable', habitatIds[1]],
      ['Nala', speciesIds[0], 'Female', 6, 'Healthy', 'Stable', habitatIds[1]],
      ['Dumbo', speciesIds[1], 'Male', 12, 'Healthy', 'Stable', habitatIds[0]],
      ['Priya', speciesIds[1], 'Female', 10, 'Recovering', 'Rescued', habitatIds[0]],
      ['Sher Khan', speciesIds[2], 'Male', 5, 'Healthy', 'Stable', habitatIds[0]],
      ['Shanti', speciesIds[2], 'Female', 4, 'Injured', 'Rescued', habitatIds[0]],
      ['Rusty', speciesIds[3], 'Male', 3, 'Healthy', 'Stable', habitatIds[3]],
      ['Scarlet', speciesIds[3], 'Female', 2, 'Healthy', 'Stable', habitatIds[3]],
      ['Rajah', speciesIds[4], 'Male', 7, 'Healthy', 'Stable', habitatIds[1]],
      ['Mohan', speciesIds[5], 'Male', 15, 'Healthy', 'Stable', habitatIds[0]]
    ];
    const animalIds = [];
    const today = new Date().toISOString().split('T')[0];
    for (const a of animalsData) {
      const res = await db.execute(
        'INSERT INTO animals (Animal_Name, Species_ID, Gender, Age, Health_Status, Conservation_Status, Habitat_ID, Date_Added) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [...a, today]
      );
      animalIds.push(res.insertId);
    }
    console.log('Created animals successfully.');

    // Seed staff directories
    const staffData = [
      ['Dr. Raj Kumar', 'Veterinarian', '9876543210', 'Morning'],
      ['Priya Singh', 'Ranger', '9876543211', 'Afternoon'],
      ['Arjun Patel', 'Caretaker', '9876543212', 'Morning'],
      ['Dr. Meena Reddy', 'Veterinarian', '9876543213', 'Evening'],
      ['Vikram Sharma', 'Manager', '9876543214', 'Rotating']
    ];
    for (const s of staffData) {
      await db.execute('INSERT INTO staff (Staff_Name, Role, Contact_Number, Shift_Timing) VALUES (?, ?, ?, ?)', s);
    }
    console.log('Created staff records successfully.');

    // Seed visitor logs
    const visitorData = [
      ['John Doe', '2025-03-01', '9111111111', 'PERMIT001'],
      ['Jane Smith', '2025-03-02', '9222222222', 'PERMIT002'],
      ['Rajesh Kumar', '2025-03-03', '9333333333', 'PERMIT003'],
      ['Priya Sharma', '2025-03-04', '9444444444', 'PERMIT004'],
      ['Ahmed Hassan', '2025-03-05', '9555555555', 'PERMIT005']
    ];
    for (const v of visitorData) {
      await db.execute('INSERT INTO visitors (Visitor_Name, Entry_Date, Contact_Number, Permit_Number) VALUES (?, ?, ?, ?)', v);
    }
    console.log('Created visitor records successfully.');

    // Seed animal medical history
    const tenDaysAgo = new Date();
    tenDaysAgo.setDate(tenDaysAgo.getDate() - 10);
    const tenDaysAgoStr = tenDaysAgo.toISOString().split('T')[0];

    const fiveDaysAgo = new Date();
    fiveDaysAgo.setDate(fiveDaysAgo.getDate() - 5);
    const fiveDaysAgoStr = fiveDaysAgo.toISOString().split('T')[0];

    const medicalRecordsData = [
      [animalIds[4], 'Injury from territorial fight', 'Wound dressing and antibiotics', today, 'Dr. Raj Kumar'],
      [animalIds[5], 'Leg injury', 'Pain medication and rest', tenDaysAgoStr, 'Dr. Raj Kumar'],
      [animalIds[3], 'Recovery from respiratory infection', 'Nutritional support', fiveDaysAgoStr, 'Dr. Meena Reddy']
    ];
    for (const r of medicalRecordsData) {
      await db.execute('INSERT INTO medical_records (Animal_ID, Disease, Treatment, Treatment_Date, Veterinarian_Name) VALUES (?, ?, ?, ?, ?)', r);
    }
    console.log('Created medical records successfully.');

    console.log('\nDatabase populated successfully with sample data!');
  } catch (error) {
    console.error('Seeding database failed:', error);
  }
}

populate();
