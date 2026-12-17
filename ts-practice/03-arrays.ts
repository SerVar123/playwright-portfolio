const prices: number[] = [29.99, 9.99, 15.99,
     49.99, 7.99, 15.99];

//console.log(prices);
// console.log(prices.length);
// console.log(prices[0]);
// console.log(prices[5]);
// console.log(prices[6]);

console.log(prices.includes(7.99));
console.log(prices.includes(100));



let total = 0;

for (const price of prices) {
    total = total + price;
}

console.log(total);
console.log(0.1 + 0.2);
console.log(Math.max(...prices));

const expensive = prices.filter(price => price > 15);
console.log(expensive);

