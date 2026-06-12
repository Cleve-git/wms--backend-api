const prisma = require('../prisma/client');

const receiveInbound = async (data) => {
    // Prisma Upsert: Kombinasi canggih untuk WMS
    const inventory = await prisma.inventory.upsert({
        // 1. Cari apakah barang ini sudah ada di gudang & rak yang sama?
        where: {
            productId_warehouseId_binLocation: {
                productId: data.productId,
                warehouseId: data.warehouseId,
                binLocation: data.binLocation
            }
        },
        // 2. Jika SUDAH ADA: Tambahkan stok fisiknya (increment)
        update: {
            physicalQty: {
                increment: data.qty 
            }
        },
        // 3. Jika BELUM ADA: Buat data rak baru dengan stok awal
        create: {
            productId: data.productId,
            warehouseId: data.warehouseId,
            binLocation: data.binLocation,
            physicalQty: data.qty
        }
    });
    
    return inventory;
};

// Fungsi untuk melihat seluruh stok di semua gudang
const checkStock = async () => {
    const stock = await prisma.inventory.findMany({
        // Include digunakan seperti JOIN di SQL, agar nama produk & gudang ikut tampil
        include: {
            product: true,
            warehouse: true
        }
    });
    return stock;
};

module.exports = {
    receiveInbound,
    checkStock
};