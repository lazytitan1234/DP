const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.json());

app.get('/catolog', async (req, res) => {
    try {
        const products = await axios.get('http://localhost:5001/products');
        const inventory = await axios.get('http://localhost:5002/inventory');

        const productIds = products.data.map((p) => p.id);
        const catalog = {};

        inventory.data.forEach((item) => {
            if (productIds.includes(item.productId)) {
                catalog[item.productId] = item.stock;
            }
        });

        res.json({ catalog });
    } catch (error) {
        res.status(500).json({ message: 'Failed to build catalog' });
    }
});

app.get('/catalog', async (req, res) => {
    try {
        const products = await axios.get('http://localhost:5001/products');
        const inventory = await axios.get('http://localhost:5002/inventory');

        const productIds = products.data.map((p) => p.id);
        const catalog = {};

        inventory.data.forEach((item) => {
            if (productIds.includes(item.productId)) {
                catalog[item.productId] = item.stock;
            }
        });

        res.json({ catalog });
    } catch (error) {
        res.status(500).json({ message: 'Failed to build catalog' });
    }
});

app.get('/productDetails/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        const product = await axios.get(`http://localhost:5001/products/${id}`);

        let quantity = 0;
        try {
            const inventory = await axios.get(`http://localhost:5002/inventory/${id}`);
            quantity = inventory.data.stock;
        } catch {
            quantity = 0;
        }

        res.json({
            id: product.data.id,
            name: product.data.name,
            price: product.data.price,
            quantity
        });
    } catch (error) {
        if (error.response) {
            return res.status(error.response.status).json(error.response.data);
        }
        res.status(500).json({ message: 'Failed to get product details' });
    }
});

app.post('/addProduct', async (req, res) => {
    try {
        const response = await axios.post('http://localhost:5001/product', req.body);
        res.status(response.status).json(response.data);
    } catch (error) {
        if (error.response) {
            return res.status(error.response.status).json(error.response.data);
        }
        res.status(500).json({ message: 'Failed to add product' });
    }
});

app.post('/addInventory', async (req, res) => {
    try {
        const response = await axios.post('http://localhost:5002/inventory', req.body);
        res.status(response.status).json(response.data);
    } catch (error) {
        if (error.response) {
            return res.status(error.response.status).json(error.response.data);
        }
        res.status(500).json({ message: 'Failed to add inventory' });
    }
});

app.listen(5003, () => {
    console.log('API Gateway Service running on http://localhost:5003');
});

 