const mongoose = require("mongoose");

const officeEquipmentSchema = new mongoose.Schema(
  {
    uniqueId: {
      type: String,
      required: true,
      unique: true,
    },
    modelNumber: {
      type: String,
      required: true,
    },
    productName: {
      type: String,
      required: true,
    },
    images: [
      {
        type: String,
        required: true,
      },
    ],
    shortDescription: {
      type: String,
      required: true,
    
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
    },
    productTable: {
      type: String,
    },
    archived: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const OfficeEquipment = mongoose.model(
  "OfficeEquipment",
  officeEquipmentSchema
);

module.exports = OfficeEquipment;
