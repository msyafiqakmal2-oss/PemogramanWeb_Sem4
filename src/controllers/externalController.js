async function getTravelQuote(req, res) {
  const apiUrl = process.env.EXTERNAL_QUOTE_API || "https://dummyjson.com/quotes/random";
  try {
    const response = await fetch(apiUrl);
    if (!response.ok) throw new Error(`External API error: ${response.status}`);
    const data = await response.json();
    res.status(200).json({ quote: data.quote, author: data.author });
  } catch (err) {
    res.status(502).json({
      message: "Gagal memuat inspirasi perjalanan.",
      error: err.message
    });
  }
}

module.exports = { getTravelQuote };
