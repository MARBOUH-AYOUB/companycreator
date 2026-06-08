require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// ========================================
// MIDDLEWARES
// ========================================
app.use(
  cors({
    origin: true,
    credentials: true,
  })
);

app.use(express.json());

// ========================================
// ROUTES
// ========================================
const companyRoutes =
  require("./routes/companies.routes");

const documentRoutes =
  require("./routes/documents.routes");

const authRoutes =
  require("./routes/auth.routes");

app.use(
  "/api/companies",
  companyRoutes
);

app.use(
  "/api/documents",
  documentRoutes
);

app.use(
  "/api/auth",
  authRoutes
);

// ========================================
// DB
// ========================================
mongoose
  .connect(process.env.MONGO_URI)
  .then(() =>
    console.log(
      "✅ MongoDB connected"
    )
  )
  .catch((err) =>
    console.log(
      "❌ DB Error:",
      err
    )
  );

// ========================================
// ERROR HANDLER
// ========================================
app.use(
  (err, req, res, next) => {

    console.error(err.stack);

    res.status(500).json({
      error:
        "Something went wrong",
    });

  }
);

// ========================================
// SERVER
// ========================================
const PORT =
  process.env.PORT || 5001;

app.listen(PORT, () => {

  console.log(
    `🚀 Server running on http://localhost:${PORT}`
  );

});