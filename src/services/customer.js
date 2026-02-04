const axios = require("axios");

const BEARER_TOKEN = "FakeCustomerToken";

// Customer API endpoint (ahmed = USER_ID from email)
const CUSTOMER_URL =
  "https://contactapi.static.fyi/lead/receive/fake/ahmed/";

/**
 * Send lead to the customer API
 * @param {Object} payload - The transformed payload with lead, product, lead_attributes, meta_attributes
 */
async function sendToCustomer(payload) {
  console.log("➡️ Sending payload to CUSTOMER API:");
  console.log(JSON.stringify(payload, null, 2));

  try {
    const response = await axios.post(CUSTOMER_URL, payload, {
      headers: {
        Authorization: `Bearer ${BEARER_TOKEN}`, // ✅ Static token
        "Content-Type": "application/json"
      },
      validateStatus: () => true // prevent axios throwing on non-2xx for debugging
    });

    console.log("📌 REQUEST HEADERS:", JSON.stringify(response.config.headers, null, 2));
    console.log("📌 REQUEST DATA:", response.config.data);
    console.log("✅ CUSTOMER API RESPONSE STATUS:", response.status);
    console.log("✅ CUSTOMER API RESPONSE DATA:", JSON.stringify(response.data, null, 2));

    // 🔹 Print the lead_token if available
    if (response.data.lead_token) {
      console.log("🎯 LEAD TOKEN:", response.data.lead_token);
    } else {
      console.warn("⚠️ No lead_token received — check payload and supported product");
    }

    return response.data;

  } catch (error) {
    if (error.response) {
      console.error("❌ CUSTOMER API ERROR STATUS:", error.response.status);
      console.error("❌ CUSTOMER API ERROR DATA:", JSON.stringify(error.response.data, null, 2));
    } else {
      console.error("❌ REQUEST FAILED:", error.message);
    }
    throw error;
  }
}

module.exports = { sendToCustomer };
