import dns from 'dns/promises';

const records = await dns.resolveMx("gmail.com");
console.log(records);