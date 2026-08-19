import dns from 'dns/promises';

const result = await dns.lookup("google.com");
console.log(result);
