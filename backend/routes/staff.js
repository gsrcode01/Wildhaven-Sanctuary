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
    let sql = 'SELECT * FROM staff';
    const params = [];
    const conditions = [];

    // Filtering
    if (req.query.Role) {
      conditions.push('Role = ?');
      params.push(req.query.Role);
    }
    if (req.query.Shift_Timing) {
      conditions.push('Shift_Timing = ?');
      params.push(req.query.Shift_Timing);
    }

    // Searching
    if (req.query.search) {
      const searchVal = `%${req.query.search}%`;
      conditions.push('(Staff_Name LIKE ? OR Role LIKE ? OR Contact_Number LIKE ?)');
      params.push(searchVal, searchVal, searchVal);
    }

    if (conditions.length > 0) {
      sql += ' WHERE ' + conditions.join(' AND ');
    }

    // Ordering
    let orderClause = ' ORDER BY Staff_Name ASC';
    if (req.query.ordering) {
      const orderFields = req.query.ordering.split(',');
      const parsedOrders = orderFields.map(field => {
        const isDesc = field.startsWith('-');
        const cleanField = isDesc ? field.substring(1) : field;
        const allowedFields = ['Staff_Name', 'Role', 'Shift_Timing'];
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
    const rows = await db.query('SELECT * FROM staff WHERE Staff_ID = ?', [req.params.id]);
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
  const { Staff_Name, Role, Contact_Number, Shift_Timing } = req.body;

  if (!Staff_Name) return res.status(400).json(validationError('Staff_Name', 'Staff Name is required.'));
  if (!Role) return res.status(400).json(validationError('Role', 'Role is required.'));
  if (!Shift_Timing) return res.status(400).json(validationError('Shift_Timing', 'Shift Timing is required.'));

  const contactErr = validateContactNumber(Contact_Number);
  if (contactErr) return res.status(400).json(validationError('Contact_Number', contactErr));

  try {
    const result = await db.execute(
      'INSERT INTO staff (Staff_Name, Role, Contact_Number, Shift_Timing) VALUES (?, ?, ?, ?)',
      [Staff_Name, Role, Contact_Number, Shift_Timing]
    );

    const newRows = await db.query('SELECT * FROM staff WHERE Staff_ID = ?', [result.insertId]);
    return res.status(201).json(newRows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// PUT update
router.put('/:id/?', async (req, res) => {
  const id = req.params.id;
  const { Staff_Name, Role, Contact_Number, Shift_Timing } = req.body;

  if (!Staff_Name) return res.status(400).json(validationError('Staff_Name', 'Staff Name is required.'));
  if (!Role) return res.status(400).json(validationError('Role', 'Role is required.'));
  if (!Shift_Timing) return res.status(400).json(validationError('Shift_Timing', 'Shift Timing is required.'));

  const contactErr = validateContactNumber(Contact_Number);
  if (contactErr) return res.status(400).json(validationError('Contact_Number', contactErr));

  try {
    const rows = await db.query('SELECT * FROM staff WHERE Staff_ID = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ detail: 'Not found.' });
    }

    await db.execute(
      'UPDATE staff SET Staff_Name = ?, Role = ?, Contact_Number = ?, Shift_Timing = ? WHERE Staff_ID = ?',
      [Staff_Name, Role, Contact_Number, Shift_Timing, id]
    );

    const updated = await db.query('SELECT * FROM staff WHERE Staff_ID = ?', [id]);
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
    const rows = await db.query('SELECT * FROM staff WHERE Staff_ID = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ detail: 'Not found.' });
    }

    const current = rows[0];
    const name = req.body.Staff_Name !== undefined ? req.body.Staff_Name : current.Staff_Name;
    const role = req.body.Role !== undefined ? req.body.Role : current.Role;
    const contact = req.body.Contact_Number !== undefined ? req.body.Contact_Number : current.Contact_Number;
    const shift = req.body.Shift_Timing !== undefined ? req.body.Shift_Timing : current.Shift_Timing;

    if (!name) return res.status(400).json(validationError('Staff_Name', 'Staff Name cannot be empty.'));
    if (!role) return res.status(400).json(validationError('Role', 'Role cannot be empty.'));
    if (!shift) return res.status(400).json(validationError('Shift_Timing', 'Shift Timing cannot be empty.'));

    if (req.body.Contact_Number !== undefined) {
      const contactErr = validateContactNumber(contact);
      if (contactErr) return res.status(400).json(validationError('Contact_Number', contactErr));
    }

    await db.execute(
      'UPDATE staff SET Staff_Name = ?, Role = ?, Contact_Number = ?, Shift_Timing = ? WHERE Staff_ID = ?',
      [name, role, contact, shift, id]
    );

    const updated = await db.query('SELECT * FROM staff WHERE Staff_ID = ?', [id]);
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
    const rows = await db.query('SELECT * FROM staff WHERE Staff_ID = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ detail: 'Not found.' });
    }
    await db.execute('DELETE FROM staff WHERE Staff_ID = ?', [id]);
    return res.status(204).send();
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;
