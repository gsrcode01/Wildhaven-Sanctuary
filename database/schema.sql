-- ============================================================
-- Wildlife Sanctuary DBMS — MySQL Schema
-- ============================================================

CREATE DATABASE IF NOT EXISTS wildlife_sanctuary
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE wildlife_sanctuary;

-- ============================================================
-- 1. species
-- ============================================================
CREATE TABLE IF NOT EXISTS species (
  Species_ID       INT          NOT NULL AUTO_INCREMENT,
  Species_Name     VARCHAR(100) NOT NULL,
  Category         VARCHAR(50)  NOT NULL,  -- Mammal, Bird, Reptile, etc.
  Endangered_Level VARCHAR(50)  NOT NULL,  -- Least Concern … Critically Endangered
  PRIMARY KEY (Species_ID)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================================
-- 2. habitats
-- ============================================================
CREATE TABLE IF NOT EXISTS habitats (
  Habitat_ID   INT            NOT NULL AUTO_INCREMENT,
  Habitat_Type VARCHAR(50)    NOT NULL,  -- Forest, Grassland, Wetland …
  Location     VARCHAR(200)   NOT NULL,
  Area_Size    DECIMAL(10, 2) NOT NULL CHECK (Area_Size >= 0),
  PRIMARY KEY (Habitat_ID)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================================
-- 3. animals
-- ============================================================
CREATE TABLE IF NOT EXISTS animals (
  Animal_ID            INT          NOT NULL AUTO_INCREMENT,
  Animal_Name          VARCHAR(100) NOT NULL,
  Species_ID           INT          NOT NULL,
  Gender               VARCHAR(20)  NOT NULL DEFAULT 'Unknown',
  Age                  INT          NOT NULL DEFAULT 0 CHECK (Age >= 0),
  Health_Status        VARCHAR(50)  NOT NULL DEFAULT 'Healthy',
  Conservation_Status  VARCHAR(50)  NOT NULL DEFAULT 'Stable',
  Habitat_ID           INT          NOT NULL,
  Date_Added           DATE         NOT NULL DEFAULT (CURRENT_DATE),
  PRIMARY KEY (Animal_ID),
  CONSTRAINT fk_animal_species FOREIGN KEY (Species_ID)
    REFERENCES species (Species_ID) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_animal_habitat FOREIGN KEY (Habitat_ID)
    REFERENCES habitats (Habitat_ID) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================================
-- 4. staff
-- ============================================================
CREATE TABLE IF NOT EXISTS staff (
  Staff_ID       INT          NOT NULL AUTO_INCREMENT,
  Staff_Name     VARCHAR(100) NOT NULL,
  Role           VARCHAR(50)  NOT NULL,  -- Ranger, Veterinarian, Guide …
  Contact_Number VARCHAR(15)  NOT NULL,
  Shift_Timing   VARCHAR(20)  NOT NULL DEFAULT 'Morning',
  PRIMARY KEY (Staff_ID)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================================
-- 5. visitors
-- ============================================================
CREATE TABLE IF NOT EXISTS visitors (
  Visitor_ID     INT          NOT NULL AUTO_INCREMENT,
  Visitor_Name   VARCHAR(100) NOT NULL,
  Entry_Date     DATE         NOT NULL,
  Contact_Number VARCHAR(15)  NOT NULL,
  Permit_Number  VARCHAR(50)  NOT NULL UNIQUE,
  PRIMARY KEY (Visitor_ID)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================================
-- 6. medical_records
-- ============================================================
CREATE TABLE IF NOT EXISTS medical_records (
  Record_ID         INT          NOT NULL AUTO_INCREMENT,
  Animal_ID         INT          NOT NULL,
  Disease           VARCHAR(200) NOT NULL,
  Treatment         TEXT,
  Treatment_Date    DATE         NOT NULL,
  Veterinarian_Name VARCHAR(100),
  PRIMARY KEY (Record_ID),
  CONSTRAINT fk_record_animal FOREIGN KEY (Animal_ID)
    REFERENCES animals (Animal_ID) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================================
-- Sample seed data (optional — remove in production)
-- ============================================================

INSERT INTO species (Species_Name, Category, Endangered_Level) VALUES
  ('Bengal Tiger',    'Mammal',  'Endangered'),
  ('Asian Elephant',  'Mammal',  'Endangered'),
  ('Indian Peacock',  'Bird',    'Least Concern'),
  ('King Cobra',      'Reptile', 'Vulnerable'),
  ('Spotted Deer',    'Mammal',  'Least Concern');

INSERT INTO habitats (Habitat_Type, Location, Area_Size) VALUES
  ('Forest',    'North Wing Zone A',   120.00),
  ('Grassland', 'East Meadows Zone B',  85.50),
  ('Wetland',   'South Marsh Zone C',   60.00);

INSERT INTO animals (Animal_Name, Species_ID, Gender, Age, Health_Status, Conservation_Status, Habitat_ID) VALUES
  ('Raju',   1, 'Male',   5, 'Healthy',          'Stable',   1),
  ('Gaja',   2, 'Female', 12, 'Healthy',         'Stable',   2),
  ('Kali',   4, 'Male',    3, 'Under Treatment', 'Stable',   3);

INSERT INTO staff (Staff_Name, Role, Contact_Number, Shift_Timing) VALUES
  ('Arjun Sharma',  'Ranger',       '9876543210', 'Morning'),
  ('Dr. Priya Rao', 'Veterinarian', '9123456780', 'Afternoon'),
  ('Meena Gupta',   'Guide',        '9001234567', 'Morning');

INSERT INTO visitors (Visitor_Name, Entry_Date, Contact_Number, Permit_Number) VALUES
  ('Rahul Verma',  '2025-07-01', '9900112233', 'VIS-2025-001'),
  ('Sunita Patel', '2025-07-15', '9988776655', 'VIS-2025-002');

INSERT INTO medical_records (Animal_ID, Disease, Treatment, Treatment_Date, Veterinarian_Name) VALUES
  (3, 'Respiratory Infection', 'Antibiotics course — 7 days', '2025-07-10', 'Dr. Priya Rao');
