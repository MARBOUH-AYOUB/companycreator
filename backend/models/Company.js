const mongoose = require("mongoose");

const associateSchema = new mongoose.Schema({
  fullName: String,
  cin: String,
  address: String,

  nationality: {
    type: String,
    default: "Marocaine",
  },

  contribution: Number,
  shares: Number,
});

const managerSchema = new mongoose.Schema({
  fullName: String,
  cin: String,

  address: String,

  birthDate: String,

  mailForwardAddress: String,

  personalAddress: String,

  role: {
    type: String,
    default: "Gérant",
  },
});

const domiciliationSchema =
  new mongoose.Schema({
    companyName: String,
    rc: String,
    patente: String,
    address: String,

    price: Number,

    startDate: String,
    endDate: String,

    durationMonths: Number,

    city: String,
    signatureCity: String,

    contractDate: String,

    paymentMethod: String,

representativeName: String,

representativeCin: String,

representativeAddress: String,

representativeRole: String,

representativeBirthDate: String,
  });

const companySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    name: String,

    type: {
      type: String,
      enum: ["SARL", "SARLAU"],
    },

    capital: Number,

    address: String,

    city: String,

    activity: [String],

    bank: String,

    ice: String,

    tribunal: String,

    rc: String,

    rcCity: String,

    ifNumber: String,

    tpNumber: String,

    phone: String,

    email: String,

    activityStartDate: String,

    sigle: String,

enseigne: String,

fax: String,

negativeCertificateDate: String,

    duration: {
      type: Number,
      default: 99,
    },

    liberationRate: {
      type: Number,
      default: 100,
    },

    associates: [associateSchema],

    manager: managerSchema,

    domiciliation: domiciliationSchema,
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "Company",
  companySchema
);