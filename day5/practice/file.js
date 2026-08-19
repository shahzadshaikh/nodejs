import dns from "dns";

//dns lookup without promise

dns.lookup("google.com", (err, address) => {
    if(err){
        console.log(err);
        return;
    }

    console.log("IP Address:", address);
})