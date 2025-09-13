const MedicalEquipment = require("../models/MedicalEquipment");
const {
  addMedicalEquipmentDb,
  singleIteamDetial,
  updateProductFromDb,
  DeleteMedicalProdFromdb,
  findAllMedicalProcInDb,
  findAllCategoryMedicalProcInDb,
  findAllMedicalEquipmentWithMatchingCategory,
  updateSingleArchiveStatusInDb,
  medicalEquipforHomepageInDb,
} = require("../services/medicalEquipment.service");

// create medical equipment
exports.createMedicalEquipment = async (req, res) => {
  try {
    // make unique user id
    const getLastPro = await MedicalEquipment.find().sort({ _id: -1 }).limit(1);
    const id = getLastPro[0]?.uniqueId;

    let uniqueId;
    if (id) {
      uniqueId = parseInt(id) + 1;
    } else {
      uniqueId = 1001;
    }
    const data = { ...req.body, uniqueId };

    const result = await addMedicalEquipmentDb(data);
    res.status(201).json({ success: true });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// get all medical product
exports.medicalEquipforHomepage = async (req, res) => {
  try {
    const { search, category, page, limit } = req.query;

    const result = await medicalEquipforHomepageInDb(
      search,
      category,
      page,
      limit
    );
    res.status(200).json({
      status: "success",
      message: "Successfully find medical equipment",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: "Couldn't  find ",
      error: error.message,
    });
  }
};
exports.allMedicalEquipment = async (req, res) => {
  try {
    const { search, category, page, limit } = req.query;

    const result = await findAllMedicalProcInDb(search, category, page, limit);
    res.status(200).json({
      status: "success",
      message: "Successfully find medical equipment",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: "Couldn't  find ",
      error: error.message,
    });
  }
};
exports.allCategoryMedicalEquipment = async (req, res) => {
  try {
    const result = await findAllCategoryMedicalProcInDb();
    res.status(200).json({
      status: "success",
      message: "Successfully find medical equipment",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: "Couldn't  find ",
      error: error.message,
    });
  }
};

// get all porduct by category
exports.medicalEquipmentMatchingCategory = async (req, res) => {
  const { category, search } = req.query;

  console.log(category, search);

  try {
    const result = await findAllMedicalEquipmentWithMatchingCategory({
      category,
      search,
    });
    res.status(200).json({
      status: "success",
      message: "Found products that match the category",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: "Couldn't  find ",
      error: error.message,
    });
  }
};

// find single medical equipment
exports.getSingleMedicalEqup = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await singleIteamDetial(id);
    res.status(200).json({
      status: "success",
      message: "Successfully find medical equipment ",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: "Couldn't find",
      error: error.message,
    });
  }
};

// update medical product
exports.updateSingleMedicalEqup = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await updateProductFromDb(id, req.body);
    res.status(200).json({
      status: "success",
      message: "Successfully Updated product",
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: "Couldn't find",
      error: error.message,
    });
  }
};

// archive product
exports.updateSingleArchiveStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await updateSingleArchiveStatusInDb(id, req.body);
    res.status(200).json({
      status: "success",
      message: "Successfully update",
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

// delete product
exports.deleteSingleMedicalEqup = async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await DeleteMedicalProdFromdb(id);

    res.status(200).json({
      status: "success",
      message: "Successfully deleted product",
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
