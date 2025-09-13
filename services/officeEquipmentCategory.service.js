const OfficeEquipmentCategory = require("../models/OfficeEquipmentCategory");

exports.createCategory = async (details) => {
  const result = await OfficeEquipmentCategory.create(details);
  return result;
};

exports.findAllCategories = async (page, limit) => {
  const result = await OfficeEquipmentCategory.find()
    .sort({ name: "asc" })
    .limit(parseInt(limit))
    .skip((parseInt(page) - 1) * parseInt(limit));
  const totla = await OfficeEquipmentCategory.countDocuments();
  return { result, totla };
};

exports.DeleteCategoryFromdb = async (id) => {
  const result = await OfficeEquipmentCategory.deleteOne({ _id: id });
  return result;
};

exports.updateCategoryFromDb = async (id, data) => {
  const result = await OfficeEquipmentCategory.updateOne({ _id: id }, { $set: data });
  return result;
};
