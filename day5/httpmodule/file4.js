import http from "http";

const server = http.createServer((req, res) => {
    if(req.url === "/api/user"){
        const user = {
            id: 1,
            name: "Shahzad",
            age: 25
        };

        res.writeHead(200, {
            "content-type": "application/json"
        })

        res.write(JSON.stringify(user));
        res.end();
    } else{
        res.writeHead(404, {
            "content-type": "text/plain"
        });

        res.write("API Not Found");
        res.end();
    }
})

server.listen(3000, () => {
    console.log("API Server running 3000 port")
})