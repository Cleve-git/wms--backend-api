const outboundService = require('../services/outboundService');

const outboundItem = async (req, res) => {
    try {
        const data = req.body;
        const result = await outboundService.processOutbound(data);
        
        res.status(200).json({
            success: true,
            message: "Barang berhasil dikeluarkan! Stok berkurang.",
            data: result
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { outboundItem };