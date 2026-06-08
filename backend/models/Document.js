const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema({
  name: String,
  filePath: String,
  companyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Company",
  },


  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },

}, { timestamps: true });

module.exports = mongoose.model("Document", documentSchema);