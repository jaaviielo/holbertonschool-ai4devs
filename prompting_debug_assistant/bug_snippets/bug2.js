function calculateTotal(price, tax) {
    let total = price - tax;

    return total;
}

function displayTotal(price, tax) {
    const result = calculateTotal(price, tax);

    console.log("Total:", result);
}

const productPrice = 100;
const tax = 15;

displayTotal(productPrice, tax);
