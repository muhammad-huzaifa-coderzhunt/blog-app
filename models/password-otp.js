const mongoose = require('mongoose');

const passwordOtpSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
    },
    otp: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);
const PasswordOtp = mongoose.model('PasswordOtp', passwordOtpSchema);

module.exports = PasswordOtp;

