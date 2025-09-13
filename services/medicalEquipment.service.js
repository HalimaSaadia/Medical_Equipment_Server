const MedicalCategory = require("../models/MedicalCategory");
const MedicalEquipment = require("../models/MedicalEquipment");
// create single medical equip
exports.addMedicalEquipmentDb = async (details) => {
  const result = await MedicalEquipment.create(details);
  return result;
};

// get all medical prod.

exports.findAllCategoryMedicalProcInDb = async () => {
  const categories = await MedicalEquipment.aggregate([
    {
      $group: {
        _id: "$category", // Group by category
        products: { $push: "$$ROOT" }, // Push all the product objects into an array
      },
    },
    {
      $project: {
        products: { $slice: ["$products", 4] }, // Limit the array to 4 products
      },
    },
    {
      $sort: { _id: 1 }, // Sort categories in ascending order by _id (category name)
    },
  ]);

  const data = categories.map((cat) => {
    return {
      [cat._id]: cat.products,
    };
  });
  return data;
};

// get all office for home page
exports.medicalEquipforHomepageInDb = async (search, category, page, limit) => {
 try{
  //  const result = await MedicalEquipment.aggregate([
  //   { $sample: { size: parseInt(limit) } },
  // ]);
  const result = await MedicalEquipment.find();
  return result;
 }catch(error){
  console.log(error)
  throw new Error(error)
 }
};

exports.findAllMedicalProcInDb = async (search, category, page, limit) => {
  const searchTerm = search === "undefined" ? "" : search;
  const regexSearch = new RegExp(searchTerm, "i");
  let query = {};
  if (category) {
    query = {
      category: category,
    };
  }

  if (search) {
    query.$or = [
      { uniqueId: { $regex: regexSearch } },
      { productName: { $regex: regexSearch } },
      { model: { $regex: regexSearch } },
      { serialNumber: { $regex: regexSearch } },
    ];
  }

  const result = await MedicalEquipment.find(query)
    .sort({ createdAt: "asc" })
    .limit(parseInt(limit))
    .skip((parseInt(page) - 1) * parseInt(limit));
  const totalMedicalEquipment = await MedicalEquipment.countDocuments(query);
  return { result, totalMedicalEquipment };
};

exports.findAllMedicalEquipmentWithMatchingCategory = async ({
  category,
  search,
}) => {
  try {
    let query = { category };

    if (search) {
      query = {
        ...query,
        $or: [
          { modelNumber: { $regex: search, $options: "i" } },
          { productName: { $regex: search, $options: "i" } },
        ],
      };
    }

    const result = await MedicalEquipment.find(query);
    return result;
  } catch (error) {
    throw new Error(error);
  }
};

// get single medical equip
exports.singleIteamDetial = async (id) => {
  const result = await MedicalEquipment.findOne({ _id: id });
  return result;
};
// update
exports.updateProductFromDb = async (id, data) => {
  const result = await MedicalEquipment.updateOne({ _id: id }, { $set: data });
  return result;
};
// update archive
exports.updateSingleArchiveStatusInDb = async (id, data) => {
  const result = await MedicalEquipment.updateOne({ _id: id }, { $set: data });
  return result;
};

// delete medical equipments
exports.DeleteMedicalProdFromdb = async (id) => {
  const result = await MedicalEquipment.deleteOne({ _id: id });
  return result;
};
