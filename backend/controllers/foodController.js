const pool = require("../storages/db");

exports.getFood = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM food ORDER BY id ASC");
    res.render("food", { food: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error retrieving food");
  }
};

exports.createFood = async (req, res) => {
  
  try {
    const { item_name, quantity, expiry_date } = req.body;
    await pool.query(
      "INSERT INTO food (item_name, quantity, expiry_date) VALUES ($1, $2, $3)",
      [item_name, quantity, expiry_date]
    );
    res.redirect("/food");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error adding food");
  }
};

exports.deleteFood = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM food WHERE id = $1", [id]);
    res.redirect("/food");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error deleting food");
  }
};

exports.showEditForm = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM food WHERE id = $1", [id]);
    if (result.rows.length === 0) return res.status(404).send("Item not found");
    res.render("editFood", { food: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};

// Handle update submission
exports.updateFood = async (req, res) => {
  try {
    const { id } = req.params;
    const { item_name, quantity, expiry_date } = req.body;
    await pool.query(
      "UPDATE food SET item_name=$1, quantity=$2, expiry_date=$3 WHERE id=$4",
      [item_name, quantity, expiry_date, id]
    );
    res.redirect("/food");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};