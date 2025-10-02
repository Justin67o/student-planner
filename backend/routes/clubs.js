const express = require('express');
const router = express.Router();
const pool = require('../storages/db');

// Show all clubs
router.get('/', async (req, res) => {
    const clubs = await pool.query('SELECT * FROM clubs ORDER BY id');
    res.render('clubs', { clubs: clubs.rows});
})

// Add new clubs
router.post('/', async (req, res) => {
    const { course_name, course_code, professor } = req.body;
    await pool.query(
        'INSERT INTO clubs (club_name, description, meeting_day, meeting_time) VALUES ($1, $2, $3)',
        [club_name, description, meeting_day, meeting_time]
    );
    res.redirect('/clubs');
})

module.exports = router;