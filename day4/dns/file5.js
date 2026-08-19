import dns from 'dns/promises';

const address = await dns.resolve6("google.com");
console.log(address);