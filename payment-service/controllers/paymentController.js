const Payment = require("../models/Payment");

const addPayment = async (req, res) => {

    try {

        const payment = new Payment({

            orderId: req.body.orderId,
            amount: req.body.amount,
            paymentMethod: req.body.paymentMethod,
            status: req.body.status

        });

        const savedPayment = await payment.save();

        res.status(201).json(savedPayment);

    }

    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    addPayment
};