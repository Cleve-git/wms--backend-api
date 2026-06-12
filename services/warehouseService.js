const prisma = require('../prisma/client');

const createWarehouse = async (warehouseData) => {
    const newWarehouse = await prisma.warehouse.create({
        data: {
            name: warehouseData.name,
            location: warehouseData.location
        }
    });
    return newWarehouse;
};

const getAllWarehouses = async () => {
    const warehouses = await prisma.warehouse.findMany();
    return warehouses;
};

module.exports = {
    createWarehouse,
    getAllWarehouses
};