const express = require("express");
const router = express.Router();
const clubController = require("../controllers/clubsController");

router.get("/", clubController.getClubs);
router.post("/", clubController.createClub);
router.post("/delete/:id", clubController.deleteClub);
router.get("/edit/:id", clubController.showEditForm);
router.post("/edit/:id", clubController.updateClub);


module.exports = router;