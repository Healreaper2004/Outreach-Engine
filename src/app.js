require("dotenv").config();

const {
  sendEmail,
} = require("./services/brevo");

const {
  generateEmail,
} = require("./utils/emailTemplate");

const {
  exportCsv,
} = require("./utils/exportCsv");

const {
  displayLeads,
} = require("./utils/displayLeads");

const {
  findLookalikeCompanies,
} = require("./services/ocean");

const {
  searchPeople,
} = require("./services/prospeo");

const {
  getEmailFromLinkedin,
} = require("./services/eazyreach");

// const {
//   enrichPerson,
// } = require("./services/prospeoEnrich");

const readlineSync =
  require("readline-sync");

const {
  saveResult,
} = require("./utils/saveResult");

const domain = process.argv[2];

async function run() {
  if (!domain) {
    console.log(
      "Usage: node src/app.js stripe.com"
    );
    return;
  }

  console.log("\n=================================");
  console.log(" OUTREACH ENGINE");
  console.log("=================================\n");

  console.log(`Input Domain: ${domain}`);
  console.log(
    `Mode: ${
      process.env.TEST_MODE === "true"
        ? "TEST"
        : "PRODUCTION"
    }`
  );

  console.log(
    "\nStage 1 - Ocean.io"
  );

  const companies =
    await findLookalikeCompanies(domain);

  console.log("\nTop Companies Found:\n");

  companies.companies
    .slice(0, 10)
    .forEach((item, index) => {
      console.log(
        `${index + 1}. ${item.company.domain}`
      );
    });

  console.log(
    "\n--------------------------------"
  );

  console.log(
    "Stage 2 - Prospeo"
  );

  console.log(
    "--------------------------------"
  );

  const firstCompany =
    companies.companies[0].company.domain;

  console.log(
    `\nSearching prospects from ${firstCompany}...\n`
  );

  const prospects =
    await searchPeople(firstCompany);

  if (
    !prospects ||
    !prospects.results ||
    prospects.results.length === 0
  ) {
    console.log(
      "No prospects returned."
    );
    return;
  }

  if (
    prospects &&
    prospects.results &&
    prospects.results.length > 0
  ) {
    exportCsv(
      prospects.results.slice(0, 5)
    );
  }

  if (
    prospects &&
    prospects.results &&
    prospects.results.length > 0
  ) {
    displayLeads(prospects.results);
  } else {
    console.log("No prospects found.");
  }

  console.log(
    "\n--------------------------------"
  );

  console.log(
    "\n--------------------------------"
  );

  console.log(
    "Stage 3 - EazyReach"
  );

  console.log(
    "--------------------------------"
  );

  prospects.results
    .slice(0, 5)
    .forEach((lead, index) => {
      console.log(
        `${index + 1}. ${lead.person.full_name}`
      );
    });

  const choice =
    readlineSync.questionInt(
      "\nSelect Lead (1-5): "
    );

  if (
    choice < 1 ||
    choice > Math.min(5, prospects.results.length)
  ) {
    console.log(
      "Invalid selection."
    );
    return;
  }

  const firstLead =
    prospects.results[choice - 1];

  const linkedinUrl =
    firstLead.person.linkedin_url;

  console.log(
    `\nResolving email from LinkedIn:\n${linkedinUrl}`
  );

  const emailResult =
    await getEmailFromLinkedin(
      linkedinUrl
    );

  if (
    !emailResult ||
    !emailResult.emails ||
    emailResult.emails.length === 0
  ) {
    console.log(
      "\nNo email found by EazyReach."
    );
    return;
  }

  const emailAddress =
    emailResult.emails[0];

  console.log("\nLead Details:\n");

  console.log(
    `Name: ${firstLead.person.full_name}`
  );

  console.log(
    `Title: ${firstLead.person.current_job_title}`
  );

  console.log(
    `LinkedIn: ${linkedinUrl}`
  );

  console.log(
    `Email: ${emailAddress}`
  );

  console.log(
    `Verification: VERIFIED`
  );

  const leadData = {
    input_domain: domain,
    similar_company: firstCompany,
    lead_name:
      firstLead.person.full_name,
    title:
      firstLead.person.current_job_title,
    linkedin: linkedinUrl,
    email: emailAddress,
    status: "VERIFIED",
    timestamp:
      new Date().toISOString()
  };

  saveResult(leadData);

  console.log("\n--------------------------------");
  console.log("Stage 4 - Safety Checkpoint");
  console.log("--------------------------------");

  console.log("\nSUMMARY");
  console.log("--------");

  console.log(
    `Company: ${firstCompany}`
  );

  console.log(
    `Lead: ${firstLead.person.full_name}`
  );

  console.log(
    `Email: ${emailAddress}`
  );

  console.log(
    `Status: ${leadData.status}`
  );

  console.log(
    "\nRecipient:"
  );

  console.log(
    emailAddress
  );

  const approval =
    readlineSync.question(
      "\nSend Email? (Y/N): "
    );

  if (
    approval.toLowerCase() !== "y"
  ) {
    console.log(
      "\nEmail cancelled by user."
    );

    return;
  }

  console.log(
    "\nApproved."
  );

  const emailBody = generateEmail({
    name: firstLead.person.full_name,
    title: firstLead.person.current_job_title,
    company:
      firstLead.company?.name ||
      firstCompany,
    email: emailAddress
  });

  const recipient =
    process.env.TEST_MODE === "true"
      ? "ayush.arya.11062004@gmail.com"
      : emailAddress;

  console.log(
    `\nSending email to: ${recipient}`
  );

  await sendEmail(
    recipient,
    "Outreach Engine Test",
    emailBody
  );
}

run();