const express = require("express");
const router = express.Router();
const medicalEquipmentController = require("../../controllers/medicalEquipment.controller");
// create
router.route("/create").post(medicalEquipmentController.createMedicalEquipment);

// get all by category
router
  .route("/allhomepage")
  .get(medicalEquipmentController.medicalEquipforHomepage);
router.route("/all").get(medicalEquipmentController.allMedicalEquipment);
router
  .route("/all-category")
  .get(medicalEquipmentController.allCategoryMedicalEquipment);
// get all route for product page
router
  .route("/category")
  .get(medicalEquipmentController.medicalEquipmentMatchingCategory);
// update archive status
router
  .route("/medical-archive/:id")
  .patch(medicalEquipmentController.updateSingleArchiveStatus);
router
  .route("/:id")
  .get(medicalEquipmentController.getSingleMedicalEqup)
  .put(medicalEquipmentController.updateSingleMedicalEqup)
  .delete(medicalEquipmentController.deleteSingleMedicalEqup);

module.exports = router;
