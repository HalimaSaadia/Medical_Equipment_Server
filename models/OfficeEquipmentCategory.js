const mongoose = require("mongoose");
const validator = require("validator");

const officeEquipmentSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    image: {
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
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const OfficeEquipmentCategory = mongoose.model(
  "OfficeEquipmentCategory",
  officeEquipmentSchema
);
module.exports = OfficeEquipmentCategory;
