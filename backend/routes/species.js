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
    const species = await db.query('SELECT * FROM species ORDER BY Species_Name ASC');
    return res.json(species);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET detail
router.get('/:id/?', async (req, res) => {
  try {
    const rows = await db.query('SELECT * FROM species WHERE Species_ID = ?', [req.params.id]);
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
  const { Species_Name, Category, Endangered_Level } = req.body;
  
  if (!Species_Name) return res.status(400).json(validationError('Species_Name', 'Species Name is required.'));
  if (!Category) return res.status(400).json(validationError('Category', 'Category is required.'));

  try {
    // Unique check
    const existing = await db.query('SELECT * FROM species WHERE Species_Name = ?', [Species_Name]);
    if (existing.length > 0) {
      return res.status(400).json(validationError('Species_Name', 'This species name is already registered.'));
    }

    const endangeredVal = Endangered_Level || 'Least Concern';
    const result = await db.execute(
      'INSERT INTO species (Species_Name, Category, Endangered_Level) VALUES (?, ?, ?)',
      [Species_Name, Category, endangeredVal]
    );

    const newRows = await db.query('SELECT * FROM species WHERE Species_ID = ?', [result.insertId]);
    return res.status(201).json(newRows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// PUT update
router.put('/:id/?', async (req, res) => {
  const id = req.params.id;
  const { Species_Name, Category, Endangered_Level } = req.body;

  if (!Species_Name) return res.status(400).json(validationError('Species_Name', 'Species Name is required.'));
  if (!Category) return res.status(400).json(validationError('Category', 'Category is required.'));

  try {
    const rows = await db.query('SELECT * FROM species WHERE Species_ID = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ detail: 'Not found.' });
    }

    // Unique check
    const existing = await db.query('SELECT * FROM species WHERE Species_Name = ? AND Species_ID != ?', [Species_Name, id]);
    if (existing.length > 0) {
      return res.status(400).json(validationError('Species_Name', 'This species name is already registered.'));
    }

    const endangeredVal = Endangered_Level || 'Least Concern';
    await db.execute(
      'UPDATE species SET Species_Name = ?, Category = ?, Endangered_Level = ? WHERE Species_ID = ?',
      [Species_Name, Category, endangeredVal, id]
    );

    const updated = await db.query('SELECT * FROM species WHERE Species_ID = ?', [id]);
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
    const rows = await db.query('SELECT * FROM species WHERE Species_ID = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ detail: 'Not found.' });
    }

    const current = rows[0];
    const name = req.body.Species_Name !== undefined ? req.body.Species_Name : current.Species_Name;
    const category = req.body.Category !== undefined ? req.body.Category : current.Category;
    const endangered = req.body.Endangered_Level !== undefined ? req.body.Endangered_Level : current.Endangered_Level;

    if (!name) return res.status(400).json(validationError('Species_Name', 'Species Name cannot be empty.'));
    if (!category) return res.status(400).json(validationError('Category', 'Category cannot be empty.'));

    // Unique check
    if (req.body.Species_Name !== undefined) {
      const existing = await db.query('SELECT * FROM species WHERE Species_Name = ? AND Species_ID != ?', [name, id]);
      if (existing.length > 0) {
        return res.status(400).json(validationError('Species_Name', 'This species name is already registered.'));
      }
    }

    await db.execute(
      'UPDATE species SET Species_Name = ?, Category = ?, Endangered_Level = ? WHERE Species_ID = ?',
      [name, category, endangered, id]
    );

    const updated = await db.query('SELECT * FROM species WHERE Species_ID = ?', [id]);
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
    const rows = await db.query('SELECT * FROM species WHERE Species_ID = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ detail: 'Not found.' });
    }

    // Protect check (is referenced by animals?)
    const refs = await db.query('SELECT Animal_ID FROM animals WHERE Species_ID = ? LIMIT 1', [id]);
    if (refs.length > 0) {
      return res.status(400).json({ detail: 'Cannot delete this record because it is referenced by other records.' });
    }

    await db.execute('DELETE FROM species WHERE Species_ID = ?', [id]);
    return res.status(204).send();
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;
