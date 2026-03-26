const express = require("express");

const app = express();
app.use(express.json());

const products = [
    { id: 1, name: "Laptop", price: 1200 },
    { id: 2, name: "Monitor", price: 300 }
];

app.get("/products", (req, res) => {
    res.json(products);
});

app.get("/products/:id", (req, res) => {
    const id = Number(req.params.id);
    const product = products.find((p) => p.id === id);

    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
});

app.post("/product", (req, res) => {
    const { id, name, price } = req.body;

    if (id == null || !name || price == null) {
        return res.status(400).json({ message: "id, name, and price are required" });
    }

    const exists = products.some((p) => p.id === Number(id));
    if (exists) {
        return res.status(400).json({ message: "Product id already exists" });
    }

    const newProduct = { id: Number(id), name, price: Number(price) };
    products.push(newProduct);

    res.status(201).json(newProduct);
});

app.listen(5001, () => {
    console.log("Product Service running on port 5001");
});
 