const MedicalCategory = require("../models/MedicalCategory");

exports.createCategory = async (details) => {
  const result = await MedicalCategory.create(details);
  return result;
};

exports.findAllCategories = async (page, limit) => {
  const result = await MedicalCategory.find()
    .sort({ name: "asc" })
    .limit(parseInt(limit))
    .skip((parseInt(page) - 1) * parseInt(limit));
  const total = await MedicalCategory.countDocuments();
  return { result, total };
};

exports.DeleteCategoryFromdb = async (id) => {
  const result = await MedicalCategory.deleteOne({ _id: id });
  return result;
};

exports.updateCategoryFromDb = async (id, data) => {
  const result = await MedicalCategory.updateOne({ _id: id }, { $set: data });
  return result;
};
