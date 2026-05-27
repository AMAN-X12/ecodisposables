const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');

 router.post('/', async (req, res) => {
     const { userId, productId, quantity } = req.body; 

    try {
         let cart = await Cart.findOne({ userId }); 

         if (!cart) {
            cart = new Cart({ userId, products: [] });
        }

         const itemIndex = cart.products.findIndex(p => p.productId == productId);

        if (itemIndex > -1) {
            cart.products[itemIndex].quantity += quantity;
        } else {
            cart.products.push({ productId, quantity });
        }

        await cart.save();
        return res.status(200).json(cart);

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Something went wrong" });
    }
});

 router.get('/', async (req, res) => {
     const { userId } = req.query; 

    try {
        if (!userId) return res.status(400).json({ message: "User ID required" });

        const cart = await Cart.findOne({ userId }).populate('products.productId');
        if (!cart) return res.json({ products: [] });  
        
        res.json(cart);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;