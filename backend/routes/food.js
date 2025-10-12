const express = require("express");
const router = express.Router();
const foodController = require("../controllers/foodController");

router.get("/", foodController.getFood);
router.post("/", foodController.createFood);
router.post("/delete/:id", foodController.deleteFood);
router.get("/edit/:id", foodController.showEditForm);
router.post("/edit/:id", foodController.updateFood);


module.exports = router;