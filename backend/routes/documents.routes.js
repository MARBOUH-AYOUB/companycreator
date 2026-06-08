const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const {
  generateDocuments,
  getDocuments,
  deleteDocument,
  downloadDocument,
} = require(
  "../controllers/document.controller"
);

router.post(
  "/generate",
  auth,
  generateDocuments
);

router.get(
  "/",
  auth,
  getDocuments
);

router.get(
  "/download/:id",
  auth,
  downloadDocument
);

router.delete(
  "/:id",
  auth,
  deleteDocument
);

module.exports = router;