const express = require("express");
const router = express.Router();
const medicalCategoryController = require("../../controllers/medicalCategory.controller");

router.route("/create").post(medicalCategoryController.createMedicalCategory);
router.route("/").get(medicalCategoryController.allMedicalCategory);

router
  .route("/:id")
  .delete(medicalCategoryController.DeleteSingleCategory)
  .put(medicalCategoryController.updateSingleCategory);

module.exports = router;
