const express = require('express');
const router = express.Router();
const db = require('../db');

// Helper to format validation errors
function validationError(field, message) {
  return { [field]: [message] };
}

const BASE_SELECT = `
  SELECT 
    a.*, 
    s.Species_Name, 
    s.Category, 
    s.Endangered_Level, 
    h.Habitat_Type, 
    h.Location, 
    h.Area_Size 
  FROM animals a
  JOIN species s ON a.Species_ID = s.Species_ID
  JOIN habitats h ON a.Habitat_ID = h.Habitat_ID
`;

function formatAnimal(row) {
  if (!row) return null;
  return {
    Animal_ID: row.Animal_ID,
    Animal_Name: row.Animal_Name,
    Species: row.Species_ID,
    Species_detail: {
      Species_ID: row.Species_ID,
      Species_Name: row.Species_Name,
      Category: row.Category,
      Endangered_Level: row.Endangered_Level
    },
    Gender: row.Gender,
    Age: row.Age,
    Health_Status: row.Health_Status,
    Conservation_Status: row.Conservation_Status,
    Habitat: row.Habitat_ID,
    Habitat_detail: {
      Habitat_ID: row.Habitat_ID,
      Habitat_Type: row.Habitat_Type,
      Location: row.Location,
      Area_Size: row.Area_Size
    },
    Date_Added: row.Date_Added
  };
}

// GET list
router.get('/', async (req, res) => {
  try {
    let sql = BASE_SELECT;
    const params = [];
    const conditions = [];

    // Filtering
    if (req.query.Health_Status) {
      conditions.push('a.Health_Status = ?');
      params.push(req.query.Health_Status);
    }
    if (req.query.Gender) {
      conditions.push('a.Gender = ?');
      params.push(req.query.Gender);
    }
    if (req.query.Conservation_Status) {
      conditions.push('a.Conservation_Status = ?');
      params.push(req.query.Conservation_Status);
    }
    if (req.query.Species) {
      conditions.push('a.Species_ID = ?');
      params.push(req.query.Species);
    }
    if (req.query.Habitat) {
      conditions.push('a.Habitat_ID = ?');
      params.push(req.query.Habitat);
    }

    // Searching
    if (req.query.search) {
      const searchVal = `%${req.query.search}%`;
      conditions.push('(a.Animal_Name LIKE ? OR a.Health_Status LIKE ? OR s.Species_Name LIKE ? OR h.Location LIKE ?)');
      params.push(searchVal, searchVal, searchVal, searchVal);
    }

    if (conditions.length > 0) {
      sql += ' WHERE ' + conditions.join(' AND ');
    }

    // Ordering
    let orderClause = ' ORDER BY a.Animal_Name ASC';
    if (req.query.ordering) {
      const orderFields = req.query.ordering.split(',');
      const parsedOrders = orderFields.map(field => {
        const isDesc = field.startsWith('-');
        const cleanField = isDesc ? field.substring(1) : field;
        const allowedMap = {
          Animal_Name: 'a.Animal_Name',
          Age: 'a.Age',
          Health_Status: 'a.Health_Status',
          Date_Added: 'a.Date_Added'
        };
        if (allowedMap[cleanField]) {
          return `${allowedMap[cleanField]} ${isDesc ? 'DESC' : 'ASC'}`;
        }
        return null;
      }).filter(Boolean);
      
      if (parsedOrders.length > 0) {
        orderClause = ' ORDER BY ' + parsedOrders.join(', ');
      }
    }
    sql += orderClause;

    const rows = await db.query(sql, params);
    return res.json(rows.map(formatAnimal));
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET detail
router.get('/:id/?', async (req, res) => {
  try {
    const sql = `${BASE_SELECT} WHERE a.Animal_ID = ?`;
    const rows = await db.query(sql, [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ detail: 'Not found.' });
    }
    return res.json(formatAnimal(rows[0]));
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// POST create
router.post('/', async (req, res) => {
  const { Animal_Name, Species, Gender, Age, Health_Status, Conservation_Status, Habitat } = req.body;
  
  if (!Animal_Name) return res.status(400).json(validationError('Animal_Name', 'Animal Name is required.'));
  if (!Species) return res.status(400).json(validationError('Species', 'Species is required.'));
  if (!Habitat) return res.status(400).json(validationError('Habitat', 'Habitat is required.'));
  if (Age === undefined || Age === null) return res.status(400).json(validationError('Age', 'Age is required.'));
  
  const numAge = Number(Age);
  if (numAge < 0) return res.status(400).json(validationError('Age', 'Age cannot be negative.'));

  try {
    // Check foreign keys exist
    const specExists = await db.query('SELECT Species_ID FROM species WHERE Species_ID = ?', [Species]);
    if (specExists.length === 0) return res.status(400).json(validationError('Species', 'Invalid species ID.'));

    const habExists = await db.query('SELECT Habitat_ID FROM habitats WHERE Habitat_ID = ?', [Habitat]);
    if (habExists.length === 0) return res.status(400).json(validationError('Habitat', 'Invalid habitat ID.'));

    const genderVal = Gender || 'Unknown';
    const healthVal = Health_Status || 'Healthy';
    const consVal = Conservation_Status || 'Stable';
    const today = new Date().toISOString().split('T')[0];

    const result = await db.execute(
      'INSERT INTO animals (Animal_Name, Species_ID, Gender, Age, Health_Status, Conservation_Status, Habitat_ID, Date_Added) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [Animal_Name, Species, genderVal, numAge, healthVal, consVal, Habitat, today]
    );

    const freshRows = await db.query(`${BASE_SELECT} WHERE a.Animal_ID = ?`, [result.insertId]);
    return res.status(201).json(formatAnimal(freshRows[0]));
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// PUT update
router.put('/:id/?', async (req, res) => {
  const id = req.params.id;
  const { Animal_Name, Species, Gender, Age, Health_Status, Conservation_Status, Habitat } = req.body;

  if (!Animal_Name) return res.status(400).json(validationError('Animal_Name', 'Animal Name is required.'));
  if (!Species) return res.status(400).json(validationError('Species', 'Species is required.'));
  if (!Habitat) return res.status(400).json(validationError('Habitat', 'Habitat is required.'));
  if (Age === undefined || Age === null) return res.status(400).json(validationError('Age', 'Age is required.'));
  
  const numAge = Number(Age);
  if (numAge < 0) return res.status(400).json(validationError('Age', 'Age cannot be negative.'));

  try {
    const rows = await db.query('SELECT * FROM animals WHERE Animal_ID = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ detail: 'Not found.' });
    }

    // Check foreign keys exist
    const specExists = await db.query('SELECT Species_ID FROM species WHERE Species_ID = ?', [Species]);
    if (specExists.length === 0) return res.status(400).json(validationError('Species', 'Invalid species ID.'));

    const habExists = await db.query('SELECT Habitat_ID FROM habitats WHERE Habitat_ID = ?', [Habitat]);
    if (habExists.length === 0) return res.status(400).json(validationError('Habitat', 'Invalid habitat ID.'));

    const genderVal = Gender || 'Unknown';
    const healthVal = Health_Status || 'Healthy';
    const consVal = Conservation_Status || 'Stable';

    await db.execute(
      'UPDATE animals SET Animal_Name = ?, Species_ID = ?, Gender = ?, Age = ?, Health_Status = ?, Conservation_Status = ?, Habitat_ID = ? WHERE Animal_ID = ?',
      [Animal_Name, Species, genderVal, numAge, healthVal, consVal, Habitat, id]
    );

    const freshRows = await db.query(`${BASE_SELECT} WHERE a.Animal_ID = ?`, [id]);
    return res.json(formatAnimal(freshRows[0]));
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// PATCH partial update
router.patch('/:id/?', async (req, res) => {
  const id = req.params.id;

  try {
    const rows = await db.query('SELECT * FROM animals WHERE Animal_ID = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ detail: 'Not found.' });
    }

    const current = rows[0];
    const name = req.body.Animal_Name !== undefined ? req.body.Animal_Name : current.Animal_Name;
    const species = req.body.Species !== undefined ? req.body.Species : current.Species_ID;
    const gender = req.body.Gender !== undefined ? req.body.Gender : current.Gender;
    const age = req.body.Age !== undefined ? req.body.Age : current.Age;
    const health = req.body.Health_Status !== undefined ? req.body.Health_Status : current.Health_Status;
    const cons = req.body.Conservation_Status !== undefined ? req.body.Conservation_Status : current.Conservation_Status;
    const habitat = req.body.Habitat !== undefined ? req.body.Habitat : current.Habitat_ID;

    if (!name) return res.status(400).json(validationError('Animal_Name', 'Animal Name cannot be empty.'));
    
    const numAge = Number(age);
    if (numAge < 0) return res.status(400).json(validationError('Age', 'Age cannot be negative.'));

    // Check foreign keys exist
    if (species) {
      const specExists = await db.query('SELECT Species_ID FROM species WHERE Species_ID = ?', [species]);
      if (specExists.length === 0) return res.status(400).json(validationError('Species', 'Invalid species ID.'));
    }
    if (habitat) {
      const habExists = await db.query('SELECT Habitat_ID FROM habitats WHERE Habitat_ID = ?', [habitat]);
      if (habExists.length === 0) return res.status(400).json(validationError('Habitat', 'Invalid habitat ID.'));
    }

    await db.execute(
      'UPDATE animals SET Animal_Name = ?, Species_ID = ?, Gender = ?, Age = ?, Health_Status = ?, Conservation_Status = ?, Habitat_ID = ? WHERE Animal_ID = ?',
      [name, species, gender, numAge, health, cons, habitat, id]
    );

    const freshRows = await db.query(`${BASE_SELECT} WHERE a.Animal_ID = ?`, [id]);
    return res.json(formatAnimal(freshRows[0]));
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// DELETE destroy
router.delete('/:id/?', async (req, res) => {
  const id = req.params.id;
  try {
    const rows = await db.query('SELECT * FROM animals WHERE Animal_ID = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ detail: 'Not found.' });
    }

    // Protect check (referenced by medical records?)
    const refs = await db.query('SELECT Record_ID FROM medical_records WHERE Animal_ID = ? LIMIT 1', [id]);
    if (refs.length > 0) {
      return res.status(400).json({ detail: 'Cannot delete this record because it is referenced by other records.' });
    }

    await db.execute('DELETE FROM animals WHERE Animal_ID = ?', [id]);
    return res.status(204).send();
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;
