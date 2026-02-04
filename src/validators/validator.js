

function validZipcode(postcode) {
  return typeof postcode === "string" && postcode.startsWith("66");
}

function isOwner(attrs) {
  // assumption based on incoming solar lead structure
  return attrs?.home_owner === true;
}

function isValidLead(data) {
  return (
    validZipcode(data?.lead?.postcode) &&
    isOwner(data?.lead_attributes)
  );
}

module.exports = { isValidLead };
