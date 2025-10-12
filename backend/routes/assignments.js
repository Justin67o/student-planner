const express = require("express");
const router = express.Router();
const assignmentController = require("../controllers/assignmentsController");

router.get("/", assignmentController.getAssignments);
router.post("/", assignmentController.createAssignment);
router.post("/delete/:id", assignmentController.deleteAssignment);
router.get("/edit/:id", assignmentController.showEditForm);
router.post("/edit/:id", assignmentController.updateAssignment);


module.exports = router;