const pool = require("../storages/db");


exports.getAssignments = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM assignments ORDER BY id ASC");

    res.render("assignments", { assignments: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error retrieving assignments");
  }
};


exports.createAssignment = async (req, res) => {
  try {
    const { title, due_date, course_code } = req.body;
    await pool.query(
      "INSERT INTO assignments (title, due_date, course_code) VALUES ($1, $2, $3)",
      [title, due_date, course_code]
    );
    res.redirect("/assignments");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error adding assignment");
  }
};


exports.deleteAssignment = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM assignments WHERE id = $1", [id]);
    res.redirect("/assignments");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error deleting assignment");
  }
};

exports.showEditForm = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM assignments WHERE id = $1", [id]);
    if (result.rows.length === 0) return res.status(404).send("assignment not found");
    res.render("editAssignment", { assignment: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};

// Handle update submission
exports.updateAssignment = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, due_date, course_code } = req.body;
    await pool.query(
      "UPDATE assignments SET title=$1, due_date=$2, course_code=$3 WHERE id=$4",
      [title, due_date, course_code, id]
    );
    res.redirect("/assignments");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};