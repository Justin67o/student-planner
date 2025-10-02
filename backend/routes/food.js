const express = require('express');
const router = express.Router();
const pool = require('../storages/db');

// Show all food
router.get('/', async (req, res) => {
    const food = await pool.query('SELECT * FROM food ORDER BY id');
    res.render('food', { food: food.rows});
})

// Add new food
router.post('/', async (req, res) => {
    const { item_name, quantity, expiration_date } = req.body;
    await pool.query(
        'INSERT INTO food (item_name, quantity, added_at, shelf_life) VALUES ($1, $2, $3)',
        [item_name, quantity, expiration_date]
    );
    res.redirect('/food');
})

module.exports = router;