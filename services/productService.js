const prisma = require('../prisma/client');

const createProduct = async (productData) => {
    const newProduct = await prisma.product.create({
        data: {
            sku: productData.sku,
            name: productData.name,
            description: productData.description,
            price: productData.price
        }
    });
    return newProduct;
};

const getAllProducts = async () => {
    const products = await prisma.product.findMany();
    return products;
};

module.exports = {
    createProduct,
    getAllProducts
};