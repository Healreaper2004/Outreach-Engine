const axios = require("axios");

async function getAuthToken() {
  return process.env.EAZYREACH_AUTH_TOKEN;
}

async function getWalletBalance(token) {
  try {
    const response = await axios.get(
      "https://api.superflow.run/b2b/getGreenBalance",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    console.log(
      "\nWallet Balance Response:"
    );

    console.log(
      JSON.stringify(
        response.data,
        null,
        2
      )
    );

    return response.data;
  } catch (err) {
    console.log(
      "\nBalance Check Error:"
    );

    console.log(
      JSON.stringify(
        err.response?.data,
        null,
        2
      )
    );

    return null;
  }
}

async function getEmailFromLinkedin(
  linkedinUrl
) {
  try {
    const token =
      process.env.EAZYREACH_AUTH_TOKEN;

    if (!token) {
      throw new Error(
        "EAZYREACH_AUTH_TOKEN missing in .env"
      );
    }

    console.log(
      "\nUsing Studio Auth Token..."
    );

    console.log(
      "\nChecking Wallet Balance..."
    );

    await getWalletBalance(
      token
    );

    console.log(
      "\nSearching LinkedIn:"
    );

    console.log(
      linkedinUrl
    );

    const response =
      await axios.post(
        "https://api.superflow.run/b2b/linkedin-emails",
        {
          linkedinUrl
        },
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
            "Content-Type":
              "application/json"
          }
        }
      );

    console.log(
      "\nLinkedIn Email Response:"
    );

    console.log(
      JSON.stringify(
        response.data,
        null,
        2
      )
    );

    return response.data;
  } catch (err) {
    console.log(
      "\nEazyReach Error:"
    );

    console.log(
      "Status:",
      err.response?.status
    );

    console.log(
      "Response:"
    );

    console.log(
      JSON.stringify(
        err.response?.data,
        null,
        2
      )
    );

    return null;
  }
}

module.exports = {
  getAuthToken,
  getWalletBalance,
  getEmailFromLinkedin
};