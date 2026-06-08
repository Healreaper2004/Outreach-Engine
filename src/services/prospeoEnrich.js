const axios = require("axios");

async function enrichPerson(personId) {
  try {
    const response = await axios.post(
      "https://api.prospeo.io/enrich-person",
      {
        only_verified_email: true,
        data: {
          person_id: personId
        }
      },
      {
        headers: {
          "X-KEY": process.env.PROSPEO_API_KEY,
          "Content-Type": "application/json"
        }
      }
    );

    return response.data;
  } catch (err) {
    console.error(
      "Prospeo Enrich Error:",
      err.response?.data || err.message
    );

    return null;
  }
}

module.exports = {
  enrichPerson,
};