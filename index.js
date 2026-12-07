const express = require("express");

const app = express();

const port = 3000;


app.use(express.json());

const products = [];

app.get("/", (req, res) => {
    res.status(200).json({
        message: "All is well"
    })
})

app.post("/api/products", (req, res) => {
    const { name, price, description, color, quantity, currency, size, type, discount } = req.body
    let id;
    if (products.length > 0) {
        id = products[products.length - 1].id + 1;
    } else {
        id = 1;
    }
    if (!name || !price || !description || !color || !quantity || !currency || !size || type == null || ( isNaN(discount) || discount < 0)) {
        res.status(400).json({
            message: `Provide valid information`
        })
    } else {
        const newProducts = { name, price, description, color, currency, size, type, discount, id }
        products.push(newProducts);
        res.status(201);
        res.send(newProducts)
    }
})

app.get("/api/products", (req, res) => {
    res.send(products)
})





app.listen(port, () => {
    console.log(`API Running On http://localhost:${port}`);

})