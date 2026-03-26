const express = require("express");

const app = express();
app.use(express.json());

const inventory = [
    { productId: 1, stock: 25 },
    { productId: 2, stock: 50 }
];

app.get("/inventory", (req, res) => {
    res.json(inventory);
});

app.get("/inventory/:productId", (req, res) => {
    const productId = Number(req.params.productId);
    const item = inventory.find((i) => i.productId === productId);

    if (!item) {
        return res.status(404).json({ message: "Inventory record not found" });
    }

    res.json(item);
});

app.post("/inventory", (req, res) => {
    const { productId, stock } = req.body;

    if (productId == null || stock == null) {
        return res.status(400).json({ message: "productId and stock are required" });
    }

    const exists = inventory.some((i) => i.productId === Number(productId));
    if (exists) {
        return res.status(400).json({ message: "Inventory for productId already exists" });
    }

    const newItem = { productId: Number(productId), stock: Number(stock) };
    inventory.push(newItem);

    res.status(201).json(newItem);
});

app.listen(5002, () => {
    console.log("Inventory Service running on port 5002");
});
 