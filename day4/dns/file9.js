import dns from "dns/promises";

//domain > Ip   Ip > domain
const domains = await dns.reverse("8.8.8.8");
console.log(domains);