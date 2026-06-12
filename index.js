const express = require('express');
const dotenv = require('dotenv');

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Memanggil routes gudang
const warehouseRoutes = require('./routes/warehouseRoutes');
app.use('/api/warehouses', warehouseRoutes);

const productRoutes = require('./routes/productRoutes');
app.use('/api/products', productRoutes);

const inventoryRoutes = require('./routes/inventoryRoutes');
app.use('/api/inventory', inventoryRoutes);

// Health check
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: "Server WMS berjalan dengan baik!"
    });
});

app.listen(PORT, () => {
    console.log(`[SERVER] WMS Backend berjalan di http://localhost:${PORT}`);
});