const express = require('express');
const router = express.Router();
const db = require('../db');

// Helper to format validation errors
function validationError(field, message) {
  return { [field]: [message] };
}

// GET list
router.get('/', async (req, res) => {
  try {
    const habitats = await db.query('SELECT * FROM habitats ORDER BY Habitat_Type ASC');
    return res.json(habitats);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET detail
router.get('/:id/?', async (req, res) => {
  try {
    const rows = await db.query('SELECT * FROM habitats WHERE Habitat_ID = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ detail: 'Not found.' });
    }
    return res.json(rows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// POST create
router.post('/', async (req, res) => {
  const { Habitat_Type, Location, Area_Size } = req.body;
  
  if (!Habitat_Type) return res.status(400).json(validationError('Habitat_Type', 'Habitat Type is required.'));
  if (!Location) return res.status(400).json(validationError('Location', 'Location is required.'));
  if (Area_Size === undefined || Area_Size === null) {
    return res.status(400).json(validationError('Area_Size', 'Area Size is required.'));
  }

  try {
    const result = await db.execute(
      'INSERT INTO habitats (Habitat_Type, Location, Area_Size) VALUES (?, ?, ?)',
      [Habitat_Type, Location, Area_Size]
    );

    const newRows = await db.query('SELECT * FROM habitats WHERE Habitat_ID = ?', [result.insertId]);
    return res.status(201).json(newRows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// PUT update
router.put('/:id/?', async (req, res) => {
  const id = req.params.id;
  const { Habitat_Type, Location, Area_Size } = req.body;

  if (!Habitat_Type) return res.status(400).json(validationError('Habitat_Type', 'Habitat Type is required.'));
  if (!Location) return res.status(400).json(validationError('Location', 'Location is required.'));
  if (Area_Size === undefined || Area_Size === null) {
    return res.status(400).json(validationError('Area_Size', 'Area Size is required.'));
  }

  try {
    const rows = await db.query('SELECT * FROM habitats WHERE Habitat_ID = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ detail: 'Not found.' });
    }

    await db.execute(
      'UPDATE habitats SET Habitat_Type = ?, Location = ?, Area_Size = ? WHERE Habitat_ID = ?',
      [Habitat_Type, Location, Area_Size, id]
    );

    const updated = await db.query('SELECT * FROM habitats WHERE Habitat_ID = ?', [id]);
    return res.json(updated[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// PATCH partial update
router.patch('/:id/?', async (req, res) => {
  const id = req.params.id;
  
  try {
    const rows = await db.query('SELECT * FROM habitats WHERE Habitat_ID = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ detail: 'Not found.' });
    }

    const current = rows[0];
    const type = req.body.Habitat_Type !== undefined ? req.body.Habitat_Type : current.Habitat_Type;
    const location = req.body.Location !== undefined ? req.body.Location : current.Location;
    const size = req.body.Area_Size !== undefined ? req.body.Area_Size : current.Area_Size;

    if (!type) return res.status(400).json(validationError('Habitat_Type', 'Habitat Type cannot be empty.'));
    if (!location) return res.status(400).json(validationError('Location', 'Location cannot be empty.'));
    if (size === undefined || size === null) return res.status(400).json(validationError('Area_Size', 'Area Size cannot be empty.'));

    await db.execute(
      'UPDATE habitats SET Habitat_Type = ?, Location = ?, Area_Size = ? WHERE Habitat_ID = ?',
      [type, location, size, id]
    );

    const updated = await db.query('SELECT * FROM habitats WHERE Habitat_ID = ?', [id]);
    return res.json(updated[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// DELETE destroy
router.delete('/:id/?', async (req, res) => {
  const id = req.params.id;
  try {
    const rows = await db.query('SELECT * FROM habitats WHERE Habitat_ID = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ detail: 'Not found.' });
    }

    // Protect check (is referenced by animals?)
    const refs = await db.query('SELECT Animal_ID FROM animals WHERE Habitat_ID = ? LIMIT 1', [id]);
    if (refs.length > 0) {
      return res.status(400).json({ detail: 'Cannot delete this record because it is referenced by other records.' });
    }

    await db.execute('DELETE FROM habitats WHERE Habitat_ID = ?', [id]);
    return res.status(204).send();
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;
