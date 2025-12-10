const QRCode = require("qrcode");

exports.generateQR = async (slotId) => {
  return QRCode.toBuffer(slotId);
};
