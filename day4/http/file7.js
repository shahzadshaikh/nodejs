import http from "http";

const server = http.createServer((req, res) => {
    console.log(req.method);
    res.end("Hello")
});

server.listen(3000);