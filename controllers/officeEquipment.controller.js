const OfficeEquipment = require("../models/OfficeEquipment");
const {
  addOfficeEquipmentDb,
  findAllOfficeProcInDb,
  singleOfficeIteamDetial,
  updateProduct,
  DeleteOfficeProdFromdb,
  findAllCategoryOfficeProcInDb,
  updateOfficeArchiveStatusinDb,
  allArchiveEquipmentinDb,
  findOfficeEqipmentMatchingCategory,
  officeEquipmentForHomepageinDb,
} = require("../services/officeEquipment.service");

// create office equipment
exports.createOfficeEquipment = async (req, res) => {
  try {
    // make unique user id
    const getLastPro = await OfficeEquipment.find().sort({ _id: -1 }).limit(1);
    const id = getLastPro[0]?.uniqueId;

    let uniqueId;
    if (id) {
      uniqueId = parseInt(id) + 1;
    } else {
      uniqueId = 1001;
    }
    const data = { ...req.body, uniqueId };

    const result = await addOfficeEquipmentDb(data);
    res.status(201).json({ success: true });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// get all office product for home page
exports.officeEquipmentForHomepage = async (req, res) => {
  try {
    const { search, page, limit } = req.query;

    const result = await officeEquipmentForHomepageinDb(search, page, limit);
    res.status(200).json({
      status: "success",
      message: "Successfully find office equipment",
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
exports.allOfficeEquipment = async (req, res) => {
  try {
    const { search, page, limit } = req.query;

    const result = await findAllOfficeProcInDb(search, page, limit);
    res.status(200).json({
      status: "success",
      message: "Successfully find office equipment",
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
// get all archive
exports.allArchiveEquipment = async (req, res) => {
  try {
    const { page, limit } = req.query;

    const result = await allArchiveEquipmentinDb(page, limit);

    console.log(result);
    res.status(200).json({
      status: "success",
      message: "Successfully find ",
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

exports.allCategoryOfficeEquipment = async (req, res) => {
  try {
    const result = await findAllCategoryOfficeProcInDb();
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

// find single office equipment
exports.getSingleOfficeEqup = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await singleOfficeIteamDetial(id);
    res.status(200).json({
      status: "success",
      message: "Successfully find office equipment ",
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

// update office product
exports.updateSingleOfficeEqup = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await updateProduct(id, req.body);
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
// update archive
exports.updateOfficeArchiveStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await updateOfficeArchiveStatusinDb(id, req.body);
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
// delete product
exports.deleteSingleOfficeEqup = async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await DeleteOfficeProdFromdb(id);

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

// Find products that match category
exports.officeEquipmentMatchingCategory = async (req, res) => {
  try {
    const { cat } = req.params;
    const { search } = req.query;

    const result = await findOfficeEqipmentMatchingCategory({ cat, search });

    res.status(200).json({
      status: "success",
      message: `Fetched equipment that match the category ${cat}`,
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: "Couldn't find eqipment that matched the category.",
      error: error.message,
    });
  }
};
