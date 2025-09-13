const {
  createCategory,
  findAllCategories,
  DeleteCategoryFromdb,
  updateCategoryFromDb,
} = require("../services/medicalCategory.services");

exports.createMedicalCategory = async (req, res) => {
  try {
    const result = await createCategory(req.body);
    res.status(201).json({ success: true });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// get all categories
exports.allMedicalCategory = async (req, res) => {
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
exports.DeleteSingleCategory = async (req, res, next) => {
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
exports.updateSingleCategory = async (req, res) => {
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
