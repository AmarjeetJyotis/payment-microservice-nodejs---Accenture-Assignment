const express = require("express");

const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();

app.use(

    "/payment",

    createProxyMiddleware({

        target: "http://localhost:3001",

        changeOrigin: true

    })

);

const PORT = 3000;

app.listen(PORT, () => {

    console.log(`API Gateway running on port ${PORT}`);

});