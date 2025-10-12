const pool = require("../storages/db");

// GET all courses
exports.getCourses = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM courses ORDER BY id ASC");
    console.log(result.rows);
    res.render("courses", { courses: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error retrieving courses");
  }
};

// CREATE a new course
exports.createCourse = async (req, res) => {
  try {
    const { course_name, course_code, professor } = req.body;
    await pool.query(
      "INSERT INTO courses (course_name, course_code, professor) VALUES ($1, $2, $3)",
      [course_name, course_code, professor]
    );
    res.redirect("/courses");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error adding course");
  }
};

// DELETE a course
exports.deleteCourse = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM courses WHERE id = $1", [id]);
    res.redirect("/courses");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error deleting course");
  }
};

exports.showEditForm = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM courses WHERE id = $1", [id]);
    if (result.rows.length === 0) return res.status(404).send("Course not found");
    res.render("editCourse", { course: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};

// Handle update submission
exports.updateCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const { course_name, course_code, professor } = req.body;
    await pool.query(
      "UPDATE courses SET course_name=$1, course_code=$2, professor=$3 WHERE id=$4",
      [course_name, course_code, professor, id]
    );
    res.redirect("/courses");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};