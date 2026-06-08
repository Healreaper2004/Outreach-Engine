function generateEmail(lead) {
  const firstName =
    lead.name?.split(" ")[0] || "there";

  return `
Hi ${firstName},

I noticed you're working as a ${lead.title} at ${lead.company}.

I recently built an AI-powered outreach engine that discovers similar companies, enriches LinkedIn profiles with verified work emails, and automates outreach workflows.

Given your role, I thought this might be interesting to share and discuss.

Looking forward to connecting.

Best regards,
Ayush Arya
https://healreaper.in
`;
}

module.exports = {
  generateEmail,
};