function calculateTotal(price, tax) {
    let total = price + tax;

    return total;
}

function displayTotal(price, tax) {
    const result = calculateTotal(price, tax);

    console.log("Total:", result);
    return result;
}

const productPrice = 100;
const tax = 15;

const result = displayTotal(productPrice, tax);

console.assert(result === 115, "Expected total: 115");
