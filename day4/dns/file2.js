import dns from "dns/promises";

const getIP = async () =>   {
    try{
        const result = await dns.lookup("google.com");

        console.log("IP:", result.address);
        console.log("Version:", result.family);
    } catch(error){
        console.log("Error:", error.message);
    }
}

getIP();
