const Company = require("../models/Company");
const Document = require("../models/Document");
const { generatePDF } = require("../services/pdf.service");
const path = require("path");
const fs = require("fs");
const archiver = require("archiver");

// ========================================
// GENERATE DOCUMENTS
// ========================================
exports.generateDocuments = async (
  req,
  res
) => {
  try {
    const { companyId } = req.body;

    // ========================================
    // GET COMPANY
    // ========================================
   const company =
  await Company.findOne({
    _id: companyId,
    user: req.user.id,
  }).lean();

    if (!company) {
      return res.status(404).json({
        message: "Company not found",
      });
    }

    // ========================================
    // ACTIVITY
    // ========================================
 const activity =
  Array.isArray(company.activity)
    ? company.activity.join(" - ")
    : company.activity || "";

    // ========================================
    // ASSOCIATES
    // ========================================
    const associates =
      company.associates
        .map(
          (a) => `

${a.fullName},
de nationalité ${
            a.nationality || "Marocaine"
          },
titulaire de la CIN ${a.cin},
demeurant à ${a.address}

`
        )
        .join("");

    // ========================================
    // APPORTS
    // ========================================
    const associatesApport =
      company.associates
        .map(
          (a) => `

- Par ${a.fullName}<br/>

De la somme en espèces de
${a.contribution} DHS

`
        )
        .join("");

    // ========================================
    // TOTAL APPORT
    // ========================================
    const totalApport =
      company.associates.reduce(
        (sum, a) => {
          const value = parseFloat(
            a.contribution
          );

          return (
            sum +
            (isNaN(value) ? 0 : value)
          );
        },
        0
      );

    // ========================================
    // PARTS
    // ========================================
    const associatesParts =
      company.associates
        .map(
          (a) => `

- ${a.fullName} :
${a.shares} Parts

`
        )
        .join("");

    // ========================================
    // TOTAL PARTS
    // ========================================
    const totalParts =
      company.associates.reduce(
        (sum, a) =>
          sum + Number(a.shares || 0),
        0
      );

    // ========================================
    // PART VALUE
    // ========================================
    const partValue =
      totalParts > 0
        ? Math.round(
            company.capital / totalParts
          )
        : 0;

    // ========================================
    // MANAGER
    // ========================================
    const managerHtml  = `

${company.manager.role} :
${company.manager.fullName}

<br/><br/>

CIN :
${company.manager.cin}

<br/><br/>

Adresse :
${company.manager.address}

<br/><br/>

Adresse personnelle :
${company.manager.personalAddress}

<br/><br/>

Date naissance :
${company.manager.birthDate}

`;

    // ========================================
    // SIGLE
    // ========================================
    const sigleBlock =
      company.sigle
        ? `et pour sigle ${company.sigle}`
        : "";

    // ========================================
    // LIBERATION
    // ========================================
    let liberationText = "";

    if (
      !company.liberationRate ||
      company.liberationRate === 100
    ) {
      liberationText = `
chacune totalement libérées,
et attribuées aux associés
en proportion de leurs apports
respectifs ; savoir.
`;
    } else {
      const fraction =
        company.liberationRate === 25
          ? "1/4"
          : company.liberationRate === 50
          ? "1/2"
          : company.liberationRate === 75
          ? "3/4"
          : `${company.liberationRate}%`;

      liberationText = `
chacune libérées à concurrence
du ${fraction},
et attribuées aux associés
en proportion de leurs apports
respectifs ; savoir.
`;
    }

    // ========================================
    // BANK BLOCK
    // ========================================
    let bankBlock = "";

    if (company.capital > 100000) {
      bankBlock = `

Laquelle somme,
les associés déclarent
l’avoir déposée dans
un compte bancaire bloqué
ouvert au nom de la Société
dans la Banque dite :
${company.bank || "............."}

`;
    }

    // ========================================
    // GERANCE
    // ========================================
    let geranceBlock = "";

    const managers =
      company.managers?.length > 0
        ? company.managers
        : [company.manager];

    const geranceDuration =
      company.geranceDuration ||
      "illimitée";

    const signatureType =
      company.signatureType ||
      "conjointe";

    if (managers.length === 1) {
      geranceBlock = `

Et dès à présent,
${managers[0].fullName},
est nommé gérant de la société
pour une durée
${geranceDuration}.

`;
    } else {
      const names = managers
        .map((m) => m.fullName)
        .join(" et ");

      geranceBlock = `

Et dès à présent,
${names},
sont nommés cogérants
statutaires de la société
pour une durée
${geranceDuration}.

<br/><br/>

En outre,
la société sera valablement
engagée par la signature
${signatureType}
des cogérants.

`;
    }

    // ========================================
    // LIMITATION GERANT
    // ========================================
    let gerantLimitBlock = "";

    if (company.limitGerant) {
      gerantLimitBlock = `

Toutefois,
les gérants ne pourront pas
sans l’autorisation
de la majorité des associés :


- Vendre, échanger
ou hypothéquer



- Se porter caution solidaire



- Contracter des emprunts
importants

`;
    }
    const formatDate = (date) => {
  if (!date) return "";

  return new Date(date)
    .toLocaleDateString("fr-FR");
};

    // ========================================
    // DATA
    // ========================================
    const data = {
      // COMPANY
      companyName: company.name,
      type: company.type,

      capital: company.capital,

      address: company.address,

      city: company.city,

      activity,

      

      mailForwardAddress:
  company.manager.mailForwardAddress,

      duration: company.duration,

      date:
        new Date().toLocaleDateString(
          "fr-FR"
        ),

      sigle:
        company.sigle || "",

      // ADMIN
      ice: company.ice,
      tribunal: company.tribunal,

      rc: company.rc,
      rcCity: company.rcCity,

      ifNumber: company.ifNumber,

      tpNumber: company.tpNumber,

      phone: company.phone,

      email: company.email,

     activityStartDate:
  formatDate(
    company.activityStartDate
  ),

      // DOMICILIATION
   domiciliation: {
  companyName:
    company.domiciliation
      ?.companyName || "",

  patente:
    company.domiciliation
      ?.patente || "",

  rc:
    company.domiciliation
      ?.rc || "",

  address:
    company.domiciliation
      ?.address || "",

  representativeName:
    company.domiciliation
      ?.representativeName || "",

  representativeCin:
    company.domiciliation
      ?.representativeCin || "",

  representativeAddress:
    company.domiciliation
      ?.representativeAddress || "",

  representativeRole:
    company.domiciliation
      ?.representativeRole || "",

  representativeBirthDate:
    formatDate(
      company.domiciliation
        ?.representativeBirthDate
    ),

  durationMonths:
    company.domiciliation
      ?.durationMonths || "",

  startDate:
    formatDate(
      company.domiciliation
        ?.startDate
    ),

  endDate:
    formatDate(
      company.domiciliation
        ?.endDate
    ),

  contractDate:
    formatDate(
      company.domiciliation
        ?.contractDate
    ),

  paymentMethod:
    company.domiciliation
      ?.paymentMethod || "",

  signatureCity:
    company.domiciliation
      ?.signatureCity || "",

  price:
    company.domiciliation
      ?.price || "",
},

      // BLOCKS
      associates,

      associatesApport,

      associatesParts,

    manager: {
  fullName:
    company.manager
      ?.fullName || "",

  cin:
    company.manager
      ?.cin || "",

  role:
    company.manager
      ?.role || "",

  address:
    company.manager
      ?.address || "",

  personalAddress:
    company.manager
      ?.personalAddress || "",

  birthPlace:
    company.manager
      ?.birthPlace || "",

  nationality:
    company.manager
      ?.nationality || "",

  birthDate:
    formatDate(
      company.manager
        ?.birthDate
    ),
},

      managerRoleArabic:
  company.manager.role === "Gérante"
    ? "السيدة"
    : "السيد",

      sigleBlock,

      liberationText,

      bankBlock,

      geranceBlock,

      gerantLimitBlock,

      // TOTALS
      totalApport,

      totalParts,

      partValue,
    };

    // ========================================
    // STATUTS PDF
    // ========================================
    const statutsFile =
      `statuts-${Date.now()}.pdf`;

    await generatePDF(
      "statuts.html",
      data,
      statutsFile
    );

    // ========================================
    // DOMICILIATION PDF
    // ========================================
    const domiciliationFile =
      `domiciliation-${Date.now()}.pdf`;

    await generatePDF(
      "domiciliation.html",
      data,
      domiciliationFile
    );

// ========================================
// MODELE 2 PDF
// ========================================
const modele2File =
  `modele2-${Date.now()}.pdf`;

await generatePDF(
  "modele2.html",
  data,
  modele2File
);




  
    // ========================================
    // SAVE DOCUMENTS
    // ========================================
    const documents =
      await Document.insertMany([
        {
          name:
            `statuts-${company.name}.pdf`,

          filePath:
            `uploads/${statutsFile}`,

          companyId: company._id,

          user: req.user.id,
        },

        {
          name:
            `domiciliation-${company.name}.pdf`,

          filePath:
            `uploads/${domiciliationFile}`,

          companyId: company._id,

          user: req.user.id,
        },
        {
  name:
    `modele2-${company.name}.pdf`,

  filePath:
    `uploads/${modele2File}`,

  companyId: company._id,

  user: req.user.id,
},

        
      ]);

 // ========================================
// ZIP FILE
// ========================================
const zipFileName =
  `${company.name}-${Date.now()}.zip`;

const zipPath = path.join(
  __dirname,
  "..",
  "uploads",
  zipFileName
);

// ========================================
// CREATE STREAM
// ========================================
const output =
  fs.createWriteStream(zipPath);

const archive = archiver("zip", {
  zlib: { level: 9 },
});

// ========================================
// HANDLE ERRORS
// ========================================
archive.on("error", (err) => {
  throw err;
});

// ========================================
// PIPE
// ========================================
archive.pipe(output);

// ========================================
// ADD FILES
// ========================================
archive.file(
  path.join(
    __dirname,
    "..",
    "uploads",
    statutsFile
  ),
  {
    name: `statuts-${company.name}.pdf`,
  }
);

archive.file(
  path.join(
    __dirname,
    "..",
    "uploads",
    domiciliationFile
  ),
  {
    name:
      `domiciliation-${company.name}.pdf`,
  }
);
archive.file(
  path.join(
    __dirname,
    "..",
    "uploads",
    modele2File
  ),
  {
    name:
      `modele2-${company.name}.pdf`,
  }
);

// ========================================
// FINALIZE
// ========================================
await archive.finalize();

await new Promise((resolve) => {
  output.on("close", resolve);
});

return res.download(
  zipPath,
  `${company.name}.zip`
);





// ========================================
// WAIT ZIP FINISH
// ========================================




    // ========================================
    // RESPONSE
    // ========================================


  } catch (error) {
    console.error(error);

    res.status(500).json({
      message:
        error.message ||
        "Server Error",
    });
  }
};


// ========================================
// GET DOCUMENTS
// ========================================
exports.getDocuments = async (
  req,
  res
) => {
  try {
    const docs = await Document.find({
      user: req.user.id,
    }).sort({
      createdAt: -1,
    });

    res.json(docs);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message:
        error.message ||
        "Server Error",
    });
  }
};

// ========================================
// DELETE DOCUMENT
// ========================================
exports.deleteDocument = async (
  req,
  res
) => {
  try {
    const doc =
      await Document.findOneAndDelete({
        _id: req.params.id,
        user: req.user.id,
      });

    if (!doc) {
      return res.status(404).json({
        message: "Document not found",
      });
    }

    res.json({
      message:
        "Document deleted successfully",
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

// ========================================
// DOWNLOAD DOCUMENT
// ========================================
exports.downloadDocument = async (
  req,
  res
) => {
  try {
    const doc =
      await Document.findOne({
        _id: req.params.id,
        user: req.user.id,
      });

    if (!doc) {
      return res.status(404).json({
        message: "Document not found",
      });
    }

    const file = path.join(
      __dirname,
      "..",
      doc.filePath
    );

    res.download(file);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message:
        error.message ||
        "Server Error",
    });
  }
};