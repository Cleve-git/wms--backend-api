const prisma = require('../prisma/client');

const processOutbound = async (data) => {
    // 1. Cek stok saat ini
    const currentStock = await prisma.inventory.findUnique({
        where: {
            productId_warehouseId_binLocation: {
                productId: data.productId,
                warehouseId: data.warehouseId,
                binLocation: data.binLocation
            }
        }
    });

    if (!currentStock || currentStock.physicalQty < data.qty) {
        throw new Error("Stok tidak mencukupi atau barang tidak ditemukan di lokasi ini!");
    }

    // 2. Kurangi stok jika aman
    const updatedInventory = await prisma.inventory.update({
        where: {
            productId_warehouseId_binLocation: {
                productId: data.productId,
                warehouseId: data.warehouseId,
                binLocation: data.binLocation
            }
        },
        data: {
            physicalQty: {
                decrement: data.qty // Fitur Prisma untuk mengurangi angka secara matematis
            }
        }
    });
    
    return updatedInventory;
};

module.exports = { processOutbound };