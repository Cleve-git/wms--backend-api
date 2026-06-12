const express = require('express');
const router = express.Router();
const inventoryController = require('../controllers/inventoryController');
const outboundController = require('../controllers/outboundController');

// URL POST untuk barang masuk
router.post('/inbound', inventoryController.inboundItem);

router.post('/outbound', outboundController.outboundItem);

// URL GET untuk cek ketersediaan stok
router.get('/', inventoryController.getStock);

module.exports = router;