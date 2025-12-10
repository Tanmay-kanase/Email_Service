const PDFDocument = require("pdfkit");

exports.generatePDF = async (booking) => {
  return new Promise((resolve) => {
    const doc = new PDFDocument();
    let buffers = [];

    doc.on("data", buffers.push.bind(buffers));
    doc.on("end", () => resolve(Buffer.concat(buffers)));

    doc.fontSize(20).text("ParkEasy Booking Receipt", { align: "center" });
    doc.moveDown();

    Object.entries(booking).forEach(([key, value]) => {
      doc.fontSize(12).text(`${key}: ${value}`);
    });

    doc.end();
  });
};
