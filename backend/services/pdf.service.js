const puppeteer = require("puppeteer");
const fs = require("fs");
const path = require("path");
const handlebars = require("handlebars");

exports.generatePDF = async (
  template,
  data,
  fileName
) => {
  try {

    // ========================================
    // TEMPLATE PATH
    // ========================================
    const templatePath = path.join(
      __dirname,
      "../templates",
      template
    );

    if (!fs.existsSync(templatePath)) {
      throw new Error(
        "Template not found"
      );
    }

    // ========================================
    // READ TEMPLATE
    // ========================================
    const source =
      fs.readFileSync(
        templatePath,
        "utf8"
      );

    // ========================================
    // HANDLEBARS COMPILE
    // ========================================
    const compiledTemplate =
      handlebars.compile(source);

    // ========================================
    // FINAL HTML
    // ========================================
    const html =
      compiledTemplate(data);

    // ========================================
    // OUTPUT
    // ========================================
    const filePath = path.join(
      __dirname,
      "../uploads",
      fileName
    );

    // ========================================
    // BROWSER
    // ========================================
    const browser =
      await puppeteer.launch({
        headless: "new",

        args: [
          "--no-sandbox",
          "--disable-setuid-sandbox",
        ],
      });

    const page =
      await browser.newPage();

    // ========================================
    // SET HTML
    // ========================================
    await page.setContent(html, {
      waitUntil: "networkidle0",
    });

    // ========================================
    // PDF
    // ========================================
    await page.pdf({
      path: filePath,

      format: "A4",

      printBackground: true,

      margin: {
        top: "20mm",
        bottom: "20mm",
        left: "15mm",
        right: "15mm",
      },
    });

    await browser.close();

    return filePath;

  } catch (err) {

    console.error(
      "PDF ERROR:",
      err.message
    );

    throw err;
  }
};