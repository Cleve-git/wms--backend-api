const inventoryService = require('../services/inventoryService');

const inboundItem = async (req, res) => {
    try {
        const data = req.body;
        const result = await inventoryService.receiveInbound(data);
        
        res.status(200).json({
            success: true,
            message: "Proses Inbound berhasil! Stok diperbarui.",
            data: result
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Gagal memproses barang masuk",
            error: error.message
        });
    }
};

const getStock = async (req, res) => {
    try {
        const stock = await inventoryService.checkStock();
        res.status(200).json({ success: true, data: stock });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    inboundItem,
    getStock
};