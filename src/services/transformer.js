const supportedProducts = ["solar", "makler", "versicherung"];

function transformLead(data) {
  let productName = data.product?.name || "solar";

  if (!supportedProducts.includes(productName)) {
    console.warn(`⚠️ Product "${productName}" not supported. Using default "solar".`);
    productName = "solar";
  }

  return {
    lead: {
      phone: data.lead.phone,
      email: data.lead.email || "",
      first_name: data.lead.first_name || "",
      last_name: data.lead.last_name || "",
      street: data.lead.street || "",
      housenumber: data.lead.housenumber || "",
      postcode: data.lead.postcode,
      city: data.lead.city || "",
      country: data.lead.country || "de"
    },
    product: {
      name: productName
    },
    lead_attributes: {
      home_owner: data.lead_attributes?.home_owner ?? true,
      baujahr: data.lead_attributes?.baujahr ?? "1995",
      haushaltsnettoeinkommen: data.lead_attributes?.haushaltsnettoeinkommen ?? "3000",
      immobilientyp: data.lead_attributes?.immobilientyp ?? ["haus"]
    },
    meta_attributes: {
      utm_source: data.meta_attributes?.utm_source ?? "google",
      optin: data.meta_attributes?.optin ?? true,
      utm_campaign: data.meta_attributes?.utm_campaign ?? "",
      utm_content: data.meta_attributes?.utm_content ?? "",
      utm_medium: data.meta_attributes?.utm_medium ?? "",
      utm_placement: data.meta_attributes?.utm_placement ?? "",
      landingpage_url: data.meta_attributes?.landingpage_url ?? "",
      unique_id: data.meta_attributes?.unique_id ?? Date.now().toString()
    }
  };
}

module.exports = { transformLead };
