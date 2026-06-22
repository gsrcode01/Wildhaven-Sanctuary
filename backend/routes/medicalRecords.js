const express = require('express');
const router = express.Router();
const db = require('../db');

// Helper to format validation errors
function validationError(field, message) {
  return { [field]: [message] };
}

function validateTreatmentDate(value) {
  if (!value) return 'Treatment date is required.';
  const today = new Date().toISOString().split('T')[0];
  if (value > today) {
    return 'Treatment date cannot be in the future.';
  }
  return null;
}

const BASE_SELECT = `
  SELECT 
    m.*, 
    a.Animal_Name, 
    a.Gender, 
    a.Age, 
    a.Health_Status, 
    a.Conservation_Status, 
    a.Date_Added, 
    a.Habitat_ID, 
    a.Species_ID,
    s.Species_Name, 
    s.Category, 
    s.Endangered_Level, 
    h.Habitat_Type, 
    h.Location, 
    h.Area_Size 
  FROM medical_records m
  JOIN animals a ON m.Animal_ID = a.Animal_ID
  JOIN species s ON a.Species_ID = s.Species_ID
  JOIN habitats h ON a.Habitat_ID = h.Habitat_ID
`;

function formatRecord(row) {
  if (!row) return null;
  return {
    Record_ID: row.Record_ID,
    Animal: row.Animal_ID,
    Animal_detail: {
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
    },
    Disease: row.Disease,
    Treatment: row.Treatment,
    Treatment_Date: row.Treatment_Date,
    Veterinarian_Name: row.Veterinarian_Name
  };
}

// GET list
router.get('/', async (req, res) => {
  try {
    let sql = BASE_SELECT;
    const params = [];
    const conditions = [];

    // Filtering
    if (req.query.Animal) {
      conditions.push('m.Animal_ID = ?');
      params.push(req.query.Animal);
    }
    if (req.query.Treatment_Date) {
      conditions.push('m.Treatment_Date = ?');
      params.push(req.query.Treatment_Date);
    }

    // Searching
    if (req.query.search) {
      const searchVal = `%${req.query.search}%`;
      conditions.push('(m.Disease LIKE ? OR m.Treatment LIKE ? OR m.Veterinarian_Name LIKE ? OR a.Animal_Name LIKE ?)');
      params.push(searchVal, searchVal, searchVal, searchVal);
    }

    if (conditions.length > 0) {
      sql += ' WHERE ' + conditions.join(' AND ');
    }

    // Ordering
    let orderClause = ' ORDER BY m.Treatment_Date DESC';
    if (req.query.ordering) {
      const orderFields = req.query.ordering.split(',');
      const parsedOrders = orderFields.map(field => {
        const isDesc = field.startsWith('-');
        const cleanField = isDesc ? field.substring(1) : field;
        const allowedMap = {
          Treatment_Date: 'm.Treatment_Date',
          Veterinarian_Name: 'm.Veterinarian_Name',
          Animal__Animal_Name: 'a.Animal_Name'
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
    return res.json(rows.map(formatRecord));
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET detail
router.get('/:id/?', async (req, res) => {
  try {
    const sql = `${BASE_SELECT} WHERE m.Record_ID = ?`;
    const rows = await db.query(sql, [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ detail: 'Not found.' });
    }
    return res.json(formatRecord(rows[0]));
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// POST create
router.post('/', async (req, res) => {
  const { Animal, Disease, Treatment, Treatment_Date, Veterinarian_Name } = req.body;

  if (!Animal) return res.status(400).json(validationError('Animal', 'Animal is required.'));
  if (!Disease) return res.status(400).json(validationError('Disease', 'Disease description is required.'));
  if (!Treatment) return res.status(400).json(validationError('Treatment', 'Treatment details are required.'));
  if (!Veterinarian_Name) return res.status(400).json(validationError('Veterinarian_Name', 'Veterinarian name is required.'));

  const dateErr = validateTreatmentDate(Treatment_Date);
  if (dateErr) return res.status(400).json(validationError('Treatment_Date', dateErr));

  try {
    // Check animal exists
    const animExists = await db.query('SELECT Animal_ID FROM animals WHERE Animal_ID = ?', [Animal]);
    if (animExists.length === 0) return res.status(400).json(validationError('Animal', 'Invalid animal ID.'));

    const result = await db.execute(
      'INSERT INTO medical_records (Animal_ID, Disease, Treatment, Treatment_Date, Veterinarian_Name) VALUES (?, ?, ?, ?, ?)',
      [Animal, Disease, Treatment, Treatment_Date, Veterinarian_Name]
    );

    const freshRows = await db.query(`${BASE_SELECT} WHERE m.Record_ID = ?`, [result.insertId]);
    return res.status(201).json(formatRecord(freshRows[0]));
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// PUT update
router.put('/:id/?', async (req, res) => {
  const id = req.params.id;
  const { Animal, Disease, Treatment, Treatment_Date, Veterinarian_Name } = req.body;

  if (!Animal) return res.status(400).json(validationError('Animal', 'Animal is required.'));
  if (!Disease) return res.status(400).json(validationError('Disease', 'Disease description is required.'));
  if (!Treatment) return res.status(400).json(validationError('Treatment', 'Treatment details are required.'));
  if (!Veterinarian_Name) return res.status(400).json(validationError('Veterinarian_Name', 'Veterinarian name is required.'));

  const dateErr = validateTreatmentDate(Treatment_Date);
  if (dateErr) return res.status(400).json(validationError('Treatment_Date', dateErr));

  try {
    const rows = await db.query('SELECT * FROM medical_records WHERE Record_ID = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ detail: 'Not found.' });
    }

    // Check animal exists
    const animExists = await db.query('SELECT Animal_ID FROM animals WHERE Animal_ID = ?', [Animal]);
    if (animExists.length === 0) return res.status(400).json(validationError('Animal', 'Invalid animal ID.'));

    await db.execute(
      'UPDATE medical_records SET Animal_ID = ?, Disease = ?, Treatment = ?, Treatment_Date = ?, Veterinarian_Name = ? WHERE Record_ID = ?',
      [Animal, Disease, Treatment, Treatment_Date, Veterinarian_Name, id]
    );

    const freshRows = await db.query(`${BASE_SELECT} WHERE m.Record_ID = ?`, [id]);
    return res.json(formatRecord(freshRows[0]));
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// PATCH partial update
router.patch('/:id/?', async (req, res) => {
  const id = req.params.id;

  try {
    const rows = await db.query('SELECT * FROM medical_records WHERE Record_ID = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ detail: 'Not found.' });
    }

    const current = rows[0];
    const animal = req.body.Animal !== undefined ? req.body.Animal : current.Animal_ID;
    const disease = req.body.Disease !== undefined ? req.body.Disease : current.Disease;
    const treatment = req.body.Treatment !== undefined ? req.body.Treatment : current.Treatment;
    const date = req.body.Treatment_Date !== undefined ? req.body.Treatment_Date : current.Treatment_Date;
    const vet = req.body.Veterinarian_Name !== undefined ? req.body.Veterinarian_Name : current.Veterinarian_Name;

    if (!disease) return res.status(400).json(validationError('Disease', 'Disease description cannot be empty.'));
    if (!treatment) return res.status(400).json(validationError('Treatment', 'Treatment details cannot be empty.'));
    if (!vet) return res.status(400).json(validationError('Veterinarian_Name', 'Veterinarian name cannot be empty.'));

    if (req.body.Treatment_Date !== undefined) {
      const dateErr = validateTreatmentDate(date);
      if (dateErr) return res.status(400).json(validationError('Treatment_Date', dateErr));
    }

    if (req.body.Animal !== undefined) {
      const animExists = await db.query('SELECT Animal_ID FROM animals WHERE Animal_ID = ?', [animal]);
      if (animExists.length === 0) return res.status(400).json(validationError('Animal', 'Invalid animal ID.'));
    }

    await db.execute(
      'UPDATE medical_records SET Animal_ID = ?, Disease = ?, Treatment = ?, Treatment_Date = ?, Veterinarian_Name = ? WHERE Record_ID = ?',
      [animal, disease, treatment, date, vet, id]
    );

    const freshRows = await db.query(`${BASE_SELECT} WHERE m.Record_ID = ?`, [id]);
    return res.json(formatRecord(freshRows[0]));
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// DELETE destroy
router.delete('/:id/?', async (req, res) => {
  const id = req.params.id;
  try {
    const rows = await db.query('SELECT * FROM medical_records WHERE Record_ID = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ detail: 'Not found.' });
    }
    await db.execute('DELETE FROM medical_records WHERE Record_ID = ?', [id]);
    return res.status(204).send();
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;
