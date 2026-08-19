import dns from 'dns/promises';

const result = await dns.resolve("google.com");

console.log(result);