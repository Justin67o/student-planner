const express = require("express");
const router = express.Router();
const courseController = require("../controllers/coursesController");

router.get("/", courseController.getCourses);
router.post("/", courseController.createCourse);
router.post("/delete/:id", courseController.deleteCourse);
router.get("/edit/:id", courseController.showEditForm);
router.post("/edit/:id", courseController.updateCourse);


module.exports = router;