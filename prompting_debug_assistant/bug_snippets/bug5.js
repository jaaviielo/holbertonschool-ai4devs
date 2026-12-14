function calculateFinalPrice(price, tax) {
    const finalPrice = price + tax;

    return finalPrice;
}

function showPrice(price, tax) {
    const result = calculateFinalPrice(price, tax);

    console.log("Final price:", result);
}

const productPrice = 100;
const tax = "15";

showPrice(productPrice, tax);
