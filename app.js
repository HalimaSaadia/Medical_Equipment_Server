const express = require("express");
const app = express();
const cors = require("cors");
const cookieParser = require("cookie-parser");
const mongoose = require("mongoose");

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "https://medical-equipment-client.vercel.app",
    ],

    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "HEAD", "OPTIONS"],
    allowedHeaders: [
      "Content-Type",
      "Origin",
      "X-Requested-With",
      "Accept",
      "x-client-key",
      "x-client-token",
      "x-client-secret",
      "Authorization",
    ],
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

// api link
const usersRoute = require("./routes/v1/users.route");
const blogRoute = require("./routes/v1/blogs.route");
const medicalEquipmentRoute = require("./routes/v1/medicalEquipment.route");
const medicalCategoryRoute = require("./routes/v1/medicalCategory.route");
const officeEquipmentRoute = require("./routes/v1/officeEquipment.route");
const clientRoute = require("./routes/v1/client.route");
const officeEquipmentCategoyrRoute = require("./routes/v1/officeEquipmentCategory.route");

// routes
app.use("/api/v1/users", usersRoute);
app.use("/api/v1/blogs", blogRoute);
app.use("/api/v1/medicalEquipment", medicalEquipmentRoute);
app.use("/api/v1/officeEquipment", officeEquipmentRoute);
app.use("/api/v1/medical-category", medicalCategoryRoute);
app.use("/api/v1/client", clientRoute);
app.use("/api/v1/office-equipment-category", officeEquipmentCategoyrRoute);

module.exports = app;
