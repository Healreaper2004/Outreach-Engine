const fs = require("fs");
const path = require("path");

function saveResult(data) {
  const outputPath = path.join(
    __dirname,
    "../../output/results.json"
  );

  fs.writeFileSync(
    outputPath,
    JSON.stringify(data, null, 2)
  );

  console.log(
    "\nResults saved to output/results.json"
  );
}

module.exports = {
  saveResult,
};