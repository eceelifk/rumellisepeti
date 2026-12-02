export const getProductPrice = (product) => {
    if (!product) return 0;
    if (product.discount && product.discount > 0) {
        return Math.round(product.price * (1 - product.discount / 100));
    }
    return product.price;
};

export const calculateItemUnitPrice = (product, size = null, extras = []) => {
    let price = getProductPrice(product);
    if (size && size.price) {
        price += size.price;
    }
    if (extras && extras.length > 0) {
        price += extras.reduce((sum, extra) => sum + extra.price, 0);
    }
    return price;
};
