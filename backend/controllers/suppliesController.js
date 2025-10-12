const pool = require("../storages/db");


exports.getSupplies = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM supplies ORDER BY id ASC");
    
    res.render("supplies", { supplies: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error retrieving supplies");
  }
};


exports.createSupplies = async (req, res) => {
  
  try {
    const { item_name, quantity, category } = req.body;
    await pool.query(
      "INSERT INTO supplies (item_name, quantity, category) VALUES ($1, $2, $3)",
      [item_name, quantity, category]
    );
    res.redirect("/supplies");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error adding supplies");
  }
};

exports.deleteSupplies = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM supplies WHERE id = $1", [id]);
    res.redirect("/supplies");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error deleting supplies");
  }
};

exports.showEditForm = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM supplies WHERE id = $1", [id]);
    if (result.rows.length === 0) return res.status(404).send("Supplies not found");
    res.render("editSupplies", { supplies: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};


exports.updateSupplies = async (req, res) => {
  try {
    const { id } = req.params;
    const { item_name, quantity, category } = req.body;
    await pool.query(
      "UPDATE supplies SET item_name=$1, quantity=$2, category=$3 WHERE id=$4",
      [item_name, quantity, category, id]
    );
    res.redirect("/supplies");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};