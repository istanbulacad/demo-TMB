const { analyzeRiasecProfile } = require("../src/tes-minat-bakat/api/analyzeHandler");

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    const analysis = await analyzeRiasecProfile(body);
    return res.status(200).json(analysis);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Gagal menganalisis profil.";
    const status = message === "Data masukan tidak valid." ? 400 : 500;
    return res.status(status).json({ error: message });
  }
};
