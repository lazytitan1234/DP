const express = require("express");
const app = express();
app.use(express.json());

// 1. Data Store
const prices = {
  harddisk: { "256GB": 80, "512GB": 120, "1TB": 200, "2TB": 350 },
  ram: { "8GB": 40, "16GB": 80, "32GB": 150 },
  monitor: { "22inch": 120, "27inch": 200, "32inch": 350 }
};

// 2. Helper: Calculates total or returns null if invalid
const getPackageTotal = (pkg) => {
  const h = prices.harddisk[pkg.harddisk];
  const r = prices.ram[pkg.ram];
  const m = prices.monitor[pkg.monitor];
  return (h && r && m) ? (h + r + m) : null;
};

// ROUTES

// Create Operation
app.post("/createPCPackage", (req, res) => {
  res.json({ 
    message: "Package created", 
    availableOptions: prices 
  });
});

// Single Calculation
app.post("/calculatePCPackage", (req, res) => {
  const total = getPackageTotal(req.body);
  
  if (total === null) return res.status(400).json({ error: "Invalid parts selected" });
  res.json({ totalCost: total });
});

// Batch Calculation
app.post("/calculatePCPackageBatch", (req, res) => {
  const packages = req.body;

  // Validate all first
  if (packages.some(pkg => getPackageTotal(pkg) === null)) {
    return res.status(400).json({ error: "One or more packages contain invalid values" });
  }

  const results = packages.map(pkg => ({
    package: pkg,
    totalCost: getPackageTotal(pkg)
  }));

  res.json(results);
});

app.listen(3000, () => console.log("Service running on port 3000"));
