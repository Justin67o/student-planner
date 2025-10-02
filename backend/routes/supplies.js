const express = require('express');
const router = express.Router();
const pool = require('../storages/db');

// Show all supplies
router.get('/', async (req, res) => {
    const supplies = await pool.query('SELECT * FROM supplies ORDER BY id');
    res.render('supplies', { supplies: supplies.rows});
})

// Add new course
router.post('/', async (req, res) => {
    const { item_name, quantity, category } = req.body;
    await pool.query(
        'INSERT INTO supplies (item_name, quantity, category) VALUES ($1, $2, $3)',
        [item_name, quantity, category]
    );
    res.redirect('/supplies');
})

module.exports = router;