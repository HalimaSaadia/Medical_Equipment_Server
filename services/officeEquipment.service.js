const MedicalEquipment = require("../models/MedicalEquipment");
const OfficeEquipment = require("../models/OfficeEquipment");

exports.addOfficeEquipmentDb = async (details) => {
  try {
    const result = await OfficeEquipment.create(details);
    return result;
  } catch (error) {
    console.error("Error adding office equipment to the database:", error);
    throw error;
  }
};

// get all office for home page

exports.officeEquipmentForHomepageinDb = async (search, page, limit) => {
  const result = await OfficeEquipment.aggregate([
    { $sample: { size: parseInt(limit) } },
  ]);
  return result;
};

exports.findAllOfficeProcInDb = async (search, page, limit) => {
  const searchTerm = search === "undefined" ? "" : search;
  const regexSearch = new RegExp(searchTerm, "i");
  let query = {};
  if (search) {
    query.$or = [
      { uniqueId: { $regex: regexSearch } },
      { modelNumber: { $regex: regexSearch } },
      { productName: { $regex: regexSearch } },
    ];
  }
  const result = await OfficeEquipment.find(query)
    .sort({ createdAt: -1 })
    .limit(parseInt(limit))
    .skip((parseInt(page) - 1) * parseInt(limit));
  const total = await OfficeEquipment.countDocuments(query);
  return { result, total };
};

exports.findAllCategoryOfficeProcInDb = async () => {
  const categories = await OfficeEquipment.aggregate([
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

exports.allArchiveEquipmentinDb = async (page, limit) => {
  const pageNum = parseInt(page, 10);
  const limitNum = parseInt(limit, 10);
  const skip = (pageNum - 1) * limitNum;
  const archivedEquipment = await MedicalEquipment.find({ archived: true })
    .skip(skip)
    .limit(limitNum);
  const archivedFromAnotherCollection = await OfficeEquipment.find({
    archived: true,
  })
    .skip(skip)
    .limit(limitNum);
  const archivedTotal = await MedicalEquipment.countDocuments({
    archived: true,
  });
  const officeTotal = await MedicalEquipment.countDocuments({ archived: true });
  const total = archivedTotal + officeTotal;

  const combinedResults = [
    ...archivedEquipment,
    ...archivedFromAnotherCollection,
  ];

  return { combinedResults, total };
};
// get single office equip
exports.singleOfficeIteamDetial = async (id) => {
  const result = await OfficeEquipment.findOne({ _id: id });
  return result;
};

// update
exports.updateProduct = async (id, data) => {
  const result = await OfficeEquipment.updateOne({ _id: id }, { $set: data });
  return result;
};
// update archive
exports.updateOfficeArchiveStatusinDb = async (id, data) => {
  const result = await OfficeEquipment.updateOne({ _id: id }, { $set: data });
  return result;
};
// delete office equipments
exports.DeleteOfficeProdFromdb = async (id) => {
  const result = await OfficeEquipment.deleteOne({ _id: id });
  return result;
};

//* Find products that match req category and search query
exports.findOfficeEqipmentMatchingCategory = async ({ cat, search }) => {
  try {
    let query = { category: cat };

    if (search) {
      query = {
        ...query,
        $or: [
          { modelNumber: { $regex: search, $options: "i" } },
          { productName: { $regex: search, $options: "i" } },
        ],
      };
    }

    const res = await OfficeEquipment.find(query);

    return res;
  } catch (error) {
    throw new Error(error);
  }
};
