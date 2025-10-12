const express = require("express");
const router = express.Router();
const suppliesController = require("../controllers/suppliesController");

router.get("/", suppliesController.getSupplies);
router.post("/", suppliesController.createSupplies);
router.post("/delete/:id", suppliesController.deleteSupplies);
router.get("/edit/:id", suppliesController.showEditForm);
router.post("/edit/:id", suppliesController.updateSupplies);


module.exports = router;