const productService = require('../services/productService');

const createProduct = async (req, res) => {
    try {
        // req.body adalah data JSON dari Thunder Client
        const data = req.body;
        
        // Data ini dikirim ke Service
        const product = await productService.createProduct(data);
        
        res.status(201).json({
            success: true,
            message: "Produk berhasil didaftarkan!",
            data: product
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Gagal menambahkan produk",
            error: error.message
        });
    }
};

const getAllProducts = async (req, res) => {
    try {
        const products = await productService.getAllProducts();
        res.status(200).json({ success: true, data: products });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    createProduct,
    getAllProducts
};