const express = require("express");
const router = express.Router();
const officeEquipmentCategoryController = require("../../controllers/officeEquipmentCategory.controller");

router.route("/create").post(officeEquipmentCategoryController.createOfficeEquipmentCategory);
router.route("/").get(officeEquipmentCategoryController.allOfficeEquipmentCategory);

router
  .route("/:id")
  .delete(officeEquipmentCategoryController.DeleteSingleOfficeEquipmentCategory)
  .put(officeEquipmentCategoryController.updateSingleOfficeEquipmentCategory);

module.exports = router;