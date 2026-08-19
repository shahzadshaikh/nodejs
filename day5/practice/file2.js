import http from "http";

//create htp server without promise
const server = http.createServer((req, res) => {
    res.write("Hello from node js");
    res.end();
})

server.listen(3000, ()=>{
    console.log("Server running on port 3000");
})