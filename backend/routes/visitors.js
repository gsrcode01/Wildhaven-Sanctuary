const express = require('express');
const router = express.Router();
const db = require('../db');

// Helper to format validation errors
function validationError(field, message) {
  return { [field]: [message] };
}

function validateContactNumber(value) {
  if (!value) return 'Contact number is required.';
  const cleaned = value.replace(/[\s\-\(\)]/g, '');
  if (!/^\+?\d{10,15}$/.test(cleaned)) {
    return 'Enter a valid contact number (10–15 digits, optionally starting with +).';
  }
  return null;
}

// GET list
router.get('/', async (req, res) => {
  try {
    let sql = 'SELECT * FROM visitors';
    const params = [];
    const conditions = [];

    // Filtering
    if (req.query.Entry_Date) {
      conditions.push('Entry_Date = ?');
      params.push(req.query.Entry_Date);
    }

    // Searching
    if (req.query.search) {
      const searchVal = `%${req.query.search}%`;
      conditions.push('(Visitor_Name LIKE ? OR Permit_Number LIKE ? OR Contact_Number LIKE ?)');
      params.push(searchVal, searchVal, searchVal);
    }

    if (conditions.length > 0) {
      sql += ' WHERE ' + conditions.join(' AND ');
    }

    // Ordering
    let orderClause = ' ORDER BY Entry_Date DESC';
    if (req.query.ordering) {
      const orderFields = req.query.ordering.split(',');
      const parsedOrders = orderFields.map(field => {
        const isDesc = field.startsWith('-');
        const cleanField = isDesc ? field.substring(1) : field;
        const allowedFields = ['Visitor_Name', 'Entry_Date'];
        if (allowedFields.includes(cleanField)) {
          return `${cleanField} ${isDesc ? 'DESC' : 'ASC'}`;
        }
        return null;
      }).filter(Boolean);

      if (parsedOrders.length > 0) {
        orderClause = ' ORDER BY ' + parsedOrders.join(', ');
      }
    }
    sql += orderClause;

    const rows = await db.query(sql, params);
    return res.json(rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET detail
router.get('/:id/?', async (req, res) => {
  try {
    const rows = await db.query('SELECT * FROM visitors WHERE Visitor_ID = ?', [req.params.id]);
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
  const { Visitor_Name, Entry_Date, Contact_Number, Permit_Number } = req.body;

  if (!Visitor_Name) return res.status(400).json(validationError('Visitor_Name', 'Visitor Name is required.'));
  if (!Entry_Date) return res.status(400).json(validationError('Entry_Date', 'Entry Date is required.'));
  if (!Permit_Number) return res.status(400).json(validationError('Permit_Number', 'Permit Number is required.'));

  const contactErr = validateContactNumber(Contact_Number);
  if (contactErr) return res.status(400).json(validationError('Contact_Number', contactErr));

  try {
    // Unique check
    const existing = await db.query('SELECT * FROM visitors WHERE Permit_Number = ?', [Permit_Number]);
    if (existing.length > 0) {
      return res.status(400).json(validationError('Permit_Number', 'This permit number is already registered.'));
    }

    const result = await db.execute(
      'INSERT INTO visitors (Visitor_Name, Entry_Date, Contact_Number, Permit_Number) VALUES (?, ?, ?, ?)',
      [Visitor_Name, Entry_Date, Contact_Number, Permit_Number]
    );

    const newRows = await db.query('SELECT * FROM visitors WHERE Visitor_ID = ?', [result.insertId]);
    return res.status(201).json(newRows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// PUT update
router.put('/:id/?', async (req, res) => {
  const id = req.params.id;
  const { Visitor_Name, Entry_Date, Contact_Number, Permit_Number } = req.body;

  if (!Visitor_Name) return res.status(400).json(validationError('Visitor_Name', 'Visitor Name is required.'));
  if (!Entry_Date) return res.status(400).json(validationError('Entry_Date', 'Entry Date is required.'));
  if (!Permit_Number) return res.status(400).json(validationError('Permit_Number', 'Permit Number is required.'));

  const contactErr = validateContactNumber(Contact_Number);
  if (contactErr) return res.status(400).json(validationError('Contact_Number', contactErr));

  try {
    const rows = await db.query('SELECT * FROM visitors WHERE Visitor_ID = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ detail: 'Not found.' });
    }

    // Unique check
    const existing = await db.query('SELECT * FROM visitors WHERE Permit_Number = ? AND Visitor_ID != ?', [Permit_Number, id]);
    if (existing.length > 0) {
      return res.status(400).json(validationError('Permit_Number', 'This permit number is already registered.'));
    }

    await db.execute(
      'UPDATE visitors SET Visitor_Name = ?, Entry_Date = ?, Contact_Number = ?, Permit_Number = ? WHERE Visitor_ID = ?',
      [Visitor_Name, Entry_Date, Contact_Number, Permit_Number, id]
    );

    const updated = await db.query('SELECT * FROM visitors WHERE Visitor_ID = ?', [id]);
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
    const rows = await db.query('SELECT * FROM visitors WHERE Visitor_ID = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ detail: 'Not found.' });
    }

    const current = rows[0];
    const name = req.body.Visitor_Name !== undefined ? req.body.Visitor_Name : current.Visitor_Name;
    const entry = req.body.Entry_Date !== undefined ? req.body.Entry_Date : current.Entry_Date;
    const contact = req.body.Contact_Number !== undefined ? req.body.Contact_Number : current.Contact_Number;
    const permit = req.body.Permit_Number !== undefined ? req.body.Permit_Number : current.Permit_Number;

    if (!name) return res.status(400).json(validationError('Visitor_Name', 'Visitor Name cannot be empty.'));
    if (!entry) return res.status(400).json(validationError('Entry_Date', 'Entry Date cannot be empty.'));
    if (!permit) return res.status(400).json(validationError('Permit_Number', 'Permit Number cannot be empty.'));

    if (req.body.Contact_Number !== undefined) {
      const contactErr = validateContactNumber(contact);
      if (contactErr) return res.status(400).json(validationError('Contact_Number', contactErr));
    }

    // Unique check
    if (req.body.Permit_Number !== undefined) {
      const existing = await db.query('SELECT * FROM visitors WHERE Permit_Number = ? AND Visitor_ID != ?', [permit, id]);
      if (existing.length > 0) {
        return res.status(400).json(validationError('Permit_Number', 'This permit number is already registered.'));
      }
    }

    await db.execute(
      'UPDATE visitors SET Visitor_Name = ?, Entry_Date = ?, Contact_Number = ?, Permit_Number = ? WHERE Visitor_ID = ?',
      [name, entry, contact, permit, id]
    );

    const updated = await db.query('SELECT * FROM visitors WHERE Visitor_ID = ?', [id]);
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
    const rows = await db.query('SELECT * FROM visitors WHERE Visitor_ID = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ detail: 'Not found.' });
    }
    await db.execute('DELETE FROM visitors WHERE Visitor_ID = ?', [id]);
    return res.status(204).send();
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;
