const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const Company = require("../models/Company");
const {
  saveCompany,
  getCompanies,
  getCompany,
  deleteCompany,
} = require("../controllers/company.controller");

// GET ALL
router.get("/", auth, getCompanies);

// GET one
router.get("/:id", auth, getCompany);

// CREATE 
router.post("/", auth, saveCompany);

// UPDATE

router.put("/:id", auth, saveCompany);

// DELETE
router.delete("/:id", auth, deleteCompany);

module.exports = router;