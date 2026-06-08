const axios = require("axios");

async function sendEmail(
  recipient,
  subject,
  content
) {
  try {
    const response = await axios.post(
      "https://api.brevo.com/v3/smtp/email",
      {
        sender: {
          name: "Ayush Arya",
          email:
            "ayush.arya@healreaper.in",
        },

        to: [
          {
            email: recipient,
          },
        ],

        subject,

        htmlContent: content.replace(/\n/g, "<br>"),
      },

      {
        headers: {
          accept: "application/json",
          "api-key":
            process.env.BREVO_API_KEY,
          "content-type":
            "application/json",
        },
      }
    );

    console.log(
      "\nEmail Sent Successfully!"
    );

    console.log(
      "Message ID:",
      response.data.messageId
    );

    return response.data;
  } catch (err) {
    console.error(
      "\nBrevo Error:"
    );

    console.error(
      err.response?.data ||
        err.message
    );

    return null;
  }
}

module.exports = {
  sendEmail,
};