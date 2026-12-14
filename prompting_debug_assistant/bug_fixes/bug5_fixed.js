function calculateFinalPrice(price, tax) {
    const finalPrice = price + tax;

    return finalPrice;
}

function showPrice(price, tax) {
    const result = calculateFinalPrice(price, tax);

    console.log("Final price:", result);
    return result;
}

const productPrice = 100;
const tax = Number("15");

const result = showPrice(productPrice, tax);

console.assert(result === 115, "Expected final price: 115");
