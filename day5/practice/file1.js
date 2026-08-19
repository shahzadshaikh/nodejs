import dns from "dns/promises";

dns.lookup("google.com")
.then((result) => {
    console.log(result);
})
.catch((err) => {
    console.log(err);
})