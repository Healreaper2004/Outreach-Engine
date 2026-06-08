const fs = require("fs");

function exportCsv(leads) {
  const header =
    "Name,Title,Company,Email Status\n";

  const rows = leads.map((lead) => {
    return `"${lead.person.full_name}","${lead.person.current_job_title}","${lead.company.name}","${lead.person.email?.status}"`;
  });

  const csv =
    header + rows.join("\n");

  fs.writeFileSync(
    "output/leads.csv",
    csv
  );

  console.log(
    "\nCSV exported to output/leads.csv"
  );
}

module.exports = {
  exportCsv,
};