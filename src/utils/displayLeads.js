function displayLeads(results) {
  console.log("\nTop Prospects:\n");

  results.slice(0, 5).forEach((lead, index) => {
    console.log(
      `${index + 1}. ${lead.person.full_name}`
    );

    console.log(
      `   Title: ${lead.person.current_job_title}`
    );

    console.log(
      `   Company: ${lead.company.name}`
    );

    console.log(
      `   Email Status: ${lead.person.email?.status}`
    );

    console.log("");
  });
}

module.exports = { displayLeads };