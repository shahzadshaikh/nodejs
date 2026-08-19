import dns from "dns/promises";

const records = await dns.resolveCname("www.example.com");
console.log(records);