const pool = require("../storages/db");

exports.getClubs = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM clubs ORDER BY id ASC");

    res.render("clubs", { clubs: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error retrieving clubs");
  }
};


exports.createClub = async (req, res) => {
  
  try {
    const { club_name, meeting_day, meeting_time } = req.body;
    console.log(req.body);
    await pool.query(
      "INSERT INTO clubs (club_name, meeting_day, meeting_time) VALUES ($1, $2, $3)",
      [club_name, meeting_day, meeting_time]
    );
    res.redirect("/clubs");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error adding club");
  }
};

exports.deleteClub = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM clubs WHERE id = $1", [id]);
    res.redirect("/clubs");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error deleting club");
  }
};

exports.showEditForm = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM clubs WHERE id = $1", [id]);
    if (result.rows.length === 0) return res.status(404).send("Club not found");
    res.render("editClub", { club: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};


exports.updateClub = async (req, res) => {
  try {
    const { id } = req.params;
    const { club_name, meeting_day, meeting_time } = req.body;
    await pool.query(
      "UPDATE clubs SET club_name=$1, meeting_day=$2, meeting_time=$3 WHERE id=$4",
      [club_name, meeting_day, meeting_time, id]
    );
    res.redirect("/clubs");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};