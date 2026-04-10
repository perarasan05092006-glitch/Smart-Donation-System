const nodemailer = require("nodemailer");

console.log("EMAIL USER:", process.env.EMAIL_USER);
console.log("EMAIL PASS:", process.env.EMAIL_PASS ? "LOADED" : "NOT LOADED");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendFoodMail = async (toEmail, helperDetails) => {
  try{

    console.log("📨 MAIL FUNCTION CALLED");
    console.log("TO EMAIL:", toEmail);
    console.log("HELPER:", helperDetails);

    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: toEmail,
      subject: "Regards of your Food Donation",
      html: `
        <h2>Someone is Ready to get your food</h2>
        <p><b>Name:</b> ${helperDetails.name}</p>
        <p><b>Phone:</b> ${helperDetails.phone}</p>
      `
    });

    console.log("✅ Email Sent:", info.response);

  }catch(err){
    console.log("❌ Email Error:", err);
  }
};
const sendHelpMail = async (toEmail, helperDetails) => {
  try{

    console.log("📨 MAIL FUNCTION CALLED");
    console.log("TO EMAIL:", toEmail);
    console.log("HELPER:", helperDetails);

    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: toEmail,
      subject: "Blood Donor Ready to Help ❤️",
      html: `
        <h2>Someone is ready to donate blood</h2>
        <p><b>Name:</b> ${helperDetails.name}</p>
        <p><b>Phone:</b> ${helperDetails.phone}</p>
      `
    });

    console.log("✅ Email Sent:", info.response);

  }catch(err){
    console.log("❌ Email Error:", err);
  }
};

module.exports = { sendHelpMail,sendFoodMail };