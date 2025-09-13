const mongoose = require("mongoose");
const validator = require("validator");
const medicalEquipmentSchema = new mongoose.Schema(
  {
    uniqueId: {
      type: String,
      required: true,
      unique: true,
    },
    model: {
      type: String,
      required: true,
    },
    productName: {
      type: String,
      required: true,
    },
    productTable: {
      type: String,
    },
    category: {
      type: String,
      required: true,
    },
    serialNumber: String,
    manufacturer: String,
    regulatoryApproval: String,
    maintenanceSchedule: String,
    images: [
      {
        type: String,
        validate: {
          validator: (value) =>
            validator.isURL(value, {
              protocols: ["http", "https"],
              require_tld: true,
              require_protocol: true,
            }),

          message: "Invalid image URL",
        },
      },
    ],
    shortDescription: {
      type: String,
      maxlength: 150,
    },
    description: String,
    dateOfManufacture: Date,
    warrantyPeriod: String,
    archived: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const MedicalEquipment = mongoose.model(
  "MedicalEquipment",
  medicalEquipmentSchema
);

module.exports = MedicalEquipment;
