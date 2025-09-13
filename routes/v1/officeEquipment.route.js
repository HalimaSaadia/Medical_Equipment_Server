const express = require("express");
const router = express.Router();
const officeEquipmentController = require("../../controllers/officeEquipment.controller");

router.route("/create").post(officeEquipmentController.createOfficeEquipment);

// get all homepage
router
  .route("/allhomepage")
  .get(officeEquipmentController.officeEquipmentForHomepage);

router.route("/all").get(officeEquipmentController.allOfficeEquipment);
router
  .route("/all-category")
  .get(officeEquipmentController.allCategoryOfficeEquipment);
router.route("/archive").get(officeEquipmentController.allArchiveEquipment);

router
  .route("/category/:cat")
  .get(officeEquipmentController.officeEquipmentMatchingCategory);
// update archive status
router
  .route("/office-archive/:id")
  .patch(officeEquipmentController.updateOfficeArchiveStatus);
router
  .route("/:id")
  .get(officeEquipmentController.getSingleOfficeEqup)
  .delete(officeEquipmentController.deleteSingleOfficeEqup)
  .put(officeEquipmentController.updateSingleOfficeEqup);

module.exports = router;
