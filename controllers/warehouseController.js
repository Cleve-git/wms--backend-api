const warehouseService = require('../services/warehouseService');

const createWarehouse = async (req, res) => {
    try {
        const data = req.body; 
        const warehouse = await warehouseService.createWarehouse(data);
        
        res.status(201).json({
            success: true,
            message: "Gudang berhasil ditambahkan!",
            data: warehouse
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Terjadi kesalahan pada server",
            error: error.message
        });
    }
};

const getAllWarehouses = async (req, res) => {
    try {
        const warehouses = await warehouseService.getAllWarehouses();
        res.status(200).json({
            success: true,
            data: warehouses
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    createWarehouse,
    getAllWarehouses
};