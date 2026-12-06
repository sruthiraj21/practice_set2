function topProductsByRevenue(orders, n = 3) {
    let result = {};

    for (let i = 0; i < orders.length; i++) {
        let product = orders[i].product;
        let revenue = orders[i].qty * orders[i].price;

        if (result[product] === undefined) {
            result[product] = revenue;
        } else {
            result[product] += revenue;
        }
    }

    let finalResult = [];

    for (let product in result) {
        finalResult.push({
            product: product,
            revenue: result[product]
        });
    }

    finalResult.sort((a, b) => b.revenue - a.revenue);

    return finalResult.slice(0, n);
}

let orders = [
    { product: 'pen', qty: 10, price: 5 },
    { product: 'bag', qty: 1, price: 900 }
];

console.log(topProductsByRevenue(orders));