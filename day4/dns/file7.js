import dns from 'dns/promises';

const records = await dns.resolveTxt("google.com");
console.log(records);