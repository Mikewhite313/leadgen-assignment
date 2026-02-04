const express = require("express");
const router = express.Router();

const { transformLead } = require("../services/transformer");
const { sendToCustomer } = require("../services/customer");

router.post("/lead", async (req, res) => {
  try {
    console.log("INCOMING BODY:", req.body);

    const payload = transformLead(req.body);

    console.log("SENDING TO CUSTOMER:", payload);

    const customerResponse = await sendToCustomer(payload);

    res.json({
      status: "sent",
      customerResponse
    });
  } catch (err) {
    console.error("ERROR:", err.response?.data || err.message);
    res.status(500).json({ error: "failed" });
  }
});

module.exports = router;
