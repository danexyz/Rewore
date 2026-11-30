
const express = require("express");

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("<h1>Rewore</h1><p>Welcome to Rewore - Online Thrift Shop!</p>");
});
app.get("/api/products", (req, res) => {
    res.json([
        {
            id: 1,
            name: "Campus T-Shirt",
            price: 350
        },
        {
            id: 2,
            name: "Campus Hoodie",
            price: 650
        }
    ]);
});

app.listen(PORT, () => {
    console.log(`Rewore server running at http://localhost:${PORT}`);
});
