const express = require('express');
const router = express.Router();
const pool = require('../storages/db');

// Show all courses
router.get('/', async (req, res) => {
    const courses = await pool.query('SELECT * FROM courses ORDER BY id');
    res.render('courses', { courses: courses.rows});
})

// Add new course
router.post('/', async (req, res) => {
    const { course_name, course_code, professor } = req.body;
    await pool.query(
        'INSERT INTO courses (course_name, course_code, professor) VALUES ($1, $2, $3)',
        [course_name, course_code, professor]
    );
    res.redirect('/courses');
})

module.exports = router;