const express = require('express');
const router = express.Router();
const pool = require('../storages/db');

// Show all assignments
router.get('/', async (req, res) => {
    const assignments = await pool.query('SELECT * FROM assignments ORDER BY id');
    res.render('assignments', { assignments: assignments.rows});
})

// Add new assignments
router.post('/', async (req, res) => {
    const { title, due_date, course_id } = req.body;
    await pool.query(
        'INSERT INTO assignments (title, due_date, course_id) VALUES ($1, $2, $3)',
        [title, due_date, course_id]
    );
    res.redirect('/assignments');
})

module.exports = router;