import dns from 'dns/promises';

const addresses = await dns.resolve4("google.com");

console.log(addresses);