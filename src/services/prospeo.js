const axios = require("axios");

async function searchPeople(companyDomain) {
  try {
    const response = await axios.post(
      "https://api.prospeo.io/search-person",
      {
        page: 1,
        filters: {
          company: {
            websites: {
              include: [companyDomain]
            }
          }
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
      "Prospeo Error:",
      err.response?.data || err.message
    );

    return null;
  }
}

module.exports = {
  searchPeople
};