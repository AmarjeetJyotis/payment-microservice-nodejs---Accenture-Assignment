const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const paymentRoutes = require("./routes/paymentRoutes");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
.connect("mongodb://127.0.0.1:27017/paymentsdb")
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});

app.use("/payment", paymentRoutes);

const PORT = 3001;

app.listen(PORT, () => {
    console.log(`Payment Service running on port ${PORT}`);
});