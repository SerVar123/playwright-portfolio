function buildUrl(base: string, path: string): string {return `${base}${path}`};


console.log(buildUrl('https://www.saucedemo.com', '/inventory.html'));
console.log(buildUrl('https://www.saucedemo.com', '/cart.html'));
console.log(buildUrl('https://www.saucedemo.com', '/checkout-step-one.html'));

function isPasswordValid(password: string): boolean {
    return password.length >= 8;
}
console.log(isPasswordValid('secret_sauce'));
console.log(isPasswordValid('1234'));
console.log(isPasswordValid('12345678'));

function calculateTotal(price: number, quantity: number, discountPercent: number = 0): number {
    return price * quantity * (1 - discountPercent / 100);
}

console.log(calculateTotal(15.99, 2));
console.log(calculateTotal(100, 3, 10));