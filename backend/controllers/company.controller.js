const Company = require("../models/Company");

// ===============================
// CREATE / UPDATE COMPANY
// ===============================
exports.saveCompany = async (req, res) => {
  try {
    const data = {
      ...req.body,
      user: req.user.id,
    };

    // ===============================
    // DEFAULTS
    // ===============================
    data.duration = data.duration || 99;

    // ===============================
    // CLEAN ASSOCIATES
    // ===============================
    data.associates = (data.associates || []).map(
      (a) => ({
        fullName: a.fullName || "",
        cin: a.cin || "",
        address: a.address || "",

        nationality:
          a.nationality || "Marocaine",

        contribution: Number(
          a.contribution || 0
        ),

        shares: Number(a.shares || 0),
      })
    );

    // ===============================
    // VALIDATE TOTAL SHARES
    // ===============================
    const totalShares =
      data.associates.reduce(
        (sum, a) =>
          sum + Number(a.shares || 0),
        0
      );

    if (
      totalShares !== Number(data.capital)
    ) {
      return res.status(400).json({
        message:
          "Total shares must equal capital",
      });
    }

    // ===============================
    // COMPANY DATA
    // ===============================
    const companyData = {
      user: req.user.id,

     
      name: data.name,
      legalForm:
  data.type === "SARL AU"
    ? "Société à responsabilité limitée à associé unique"
    : "Société à responsabilité limitée",

      sigle: data.sigle || "",

enseigne:
  data.enseigne || "",

fax:
  data.fax || "",

negativeCertificateDate:
  data.negativeCertificateDate || "",

      capital: Number(data.capital || 0),

      address: data.address || "",
      city: data.city || "",

      activity:
  Array.isArray(data.activity)
    ? data.activity.join(" - ")
    : data.activity || "",

      bank: data.bank || "",

      ice: data.ice || "",

      tribunal: data.tribunal || "",

      rc: data.rc || "",

      rcCity: data.rcCity || "",

      ifNumber: data.ifNumber || "",

      tpNumber: data.tpNumber || "",

      phone: data.phone || "",

      email: data.email || "",

      activityStartDate:
        data.activityStartDate || "",

      duration:
        Number(data.duration) || 99,

      liberationRate:
        Number(data.liberationRate) ||
        100,

      // ASSOCIATES
      associates: data.associates,

      // MANAGER
      manager: {
        fullName:
          data.manager?.fullName || "",

        cin: data.manager?.cin || "",

        address:
          data.manager?.address || "",

        birthDate:
          data.manager?.birthDate || "",

        personalAddress:
          data.manager
            ?.personalAddress || "",

        role:
          data.manager?.role ||
          "Gérant",

          birthPlace:
  data.manager?.birthPlace || "",

nationality:
  data.manager?.nationality ||
  "Marocaine",

        mailForwardAddress:
           data.manager
          ?.mailForwardAddress || "",
      },

      // DOMICILIATION
      domiciliation: {
        companyName:
          data.domiciliation
            ?.companyName || "",

        rc:
          data.domiciliation?.rc || "",

        patente:
          data.domiciliation
            ?.patente || "",

        address:
          data.domiciliation
            ?.address || "",

        price: Number(
          data.domiciliation?.price || 0
        ),

        paymentMethod:
  data.domiciliation
    ?.paymentMethod || "",

representativeName:
  data.domiciliation
    ?.representativeName || "",

representativeCin:
  data.domiciliation
    ?.representativeCin || "",

representativeAddress:
  data.domiciliation
    ?.representativeAddress || "",

representativeRole:
  data.domiciliation
    ?.representativeRole || "",

representativeBirthDate:
  data.domiciliation
    ?.representativeBirthDate || "",

        startDate:
          data.domiciliation
            ?.startDate || "",

        endDate:
          data.domiciliation?.endDate ||
          "",

        durationMonths: Number(
          data.domiciliation
            ?.durationMonths || 12
        ),

        city:
          data.domiciliation?.city ||
          "",

        signatureCity:
          data.domiciliation
            ?.signatureCity || "",

        contractDate:
          data.domiciliation
            ?.contractDate || "",
      },
    };

    // ===============================
    // UPDATE
    // ===============================
    let company;

    if (data._id) {
      company =
        await Company.findOneAndUpdate(
          {
            _id: data._id,
            user: req.user.id,
          },
          companyData,
          {
            new: true,
          }
        );
    }

    // ===============================
    // CREATE
    // ===============================
    else {
      company =
        await Company.create(companyData);
    }

    // ===============================
    // RESPONSE
    // ===============================
    res.json(company);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message:
        error.message ||
        "Server Error",
    });
  }
};

// ===============================
// GET ALL COMPANIES
// ===============================
exports.getCompanies = async (
  req,
  res
) => {
  try {
    const companies =
      await Company.find({
        user: req.user.id,
      }).sort({
        createdAt: -1,
      });

    res.json(companies);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message:
        error.message ||
        "Server Error",
    });
  }
};

// ===============================
// GET SINGLE COMPANY
// ===============================
exports.getCompany = async (
  req,
  res
) => {
  try {
    const company =
      await Company.findOne({
        _id: req.params.id,
        user: req.user.id,
      });

    if (!company) {
      return res.status(404).json({
        message: "Company not found",
      });
    }

    res.json(company);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message:
        error.message ||
        "Server Error",
    });
  }
};

// ===============================
// DELETE COMPANY
// ===============================
exports.deleteCompany = async (
  req,
  res
) => {
  try {
    const company =
      await Company.findOneAndDelete({
        _id: req.params.id,
        user: req.user.id,
      });

    if (!company) {
      return res.status(404).json({
        message: "Company not found",
      });
    }

    res.json({
      message:
        "Company deleted successfully",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message:
        error.message ||
        "Server Error",
    });
  }
};


exports.getCompany = async (req, res) => {
  try {
    const company = await Company.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!company) {
      return res.status(404).json({
        message: "Company not found",
      });
    }

    res.json(company);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

exports.deleteCompany = async (req, res) => {
  try {
    const company =
      await Company.findOneAndDelete({
        _id: req.params.id,
        user: req.user.id,
      });

    if (!company) {
      return res.status(404).json({
        message: "Company not found",
      });
    }

    res.json({
      message:
        "Deleted successfully",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
};