const { buses } = require("../data/store");

function listBuses(req, res) {
  const { category, search } = req.query;
  let result = [...buses];
  if (category && category !== "all") {
    result = result.filter((b) => b.category.toLowerCase() === category.toLowerCase());
  }
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      (b) => b.name.toLowerCase().includes(q) || b.description.toLowerCase().includes(q)
    );
  }
  res.status(200).json({ data: result });
}

module.exports = { listBuses };
