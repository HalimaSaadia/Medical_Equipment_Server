const express = require("express");
const router = express.Router();
const clinetController = require("../../controllers/client.controller");

router.route("/create").post(clinetController.createClient);

router.route("/").get(clinetController.getAllClient);

router
  .route("/:id")
  .delete(clinetController.deleteClient)
  .put(clinetController.updateClient);

module.exports = router;
