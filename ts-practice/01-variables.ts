const baseUrl = 'https://www.saucedemo.com';
const username: string = 'standard_user';
const password: string = 'secret_sauce';
const timeoutMs = 5000;
const isHeadless = true;

console.log(`Logging in as ${username} to ${baseUrl}`);
console.log(`Using the password as ${password}`);
console.log(`Timeout: ${timeoutMs} ms, headless: ${isHeadless}`);