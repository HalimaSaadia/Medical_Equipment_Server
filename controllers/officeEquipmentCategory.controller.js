const {
   
  } = require("../services/medicalCategory.services");
const { createCategory, findAllCategories, DeleteCategoryFromdb, updateCategoryFromDb } = require("../services/officeEquipmentCategory.service");
  
  exports.createOfficeEquipmentCategory = async (req, res) => {
    try {
      const result = await createCategory(req.body);
      res.status(201).json({ success: true });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  };
  
  // get all categories
  exports.allOfficeEquipmentCategory = async (req, res) => {
    try {
      const { page, limit } = req.query;
      const result = await findAllCategories(page, limit);
      res.status(200).json({
        status: "success",
        message: "Successfully get all Categories",
        data: result,
      });
    } catch (error) {
      res.status(500).json({
        status: "fail",
        message: "Couldn't  find any blogs",
        error: error.message,
      });
    }
  };
  
  // delete single category
  exports.DeleteSingleOfficeEquipmentCategory = async (req, res, next) => {
    try {
      const { id } = req.params;
  
      const result = await DeleteCategoryFromdb(id);
  
      res.status(200).json({
        status: "success",
        message: "Successfully deleted",
        data: result,
      });
    } catch (error) {
      res.status(500).json({
        status: "fail",
        message: "Couldn't  find",
        error: error.message,
      });
    }
  };
  
  // update
  exports.updateSingleOfficeEquipmentCategory = async (req, res) => {
    try {
      const { id } = req.params;
      const result = await updateCategoryFromDb(id, req.body);
      res.status(200).json({
        status: "success",
        message: "Successfully Updated ",
      });
    } catch (error) {
      res.status(500).json({
        status: "fail",
        message: "Couldn't find",
        error: error.message,
      });
    }
  };
  