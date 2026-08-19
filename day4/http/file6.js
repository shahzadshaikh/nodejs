import http from "http";

const server = http.createServer((req, res) => {

    console.log(req.url);

    res.end("Request received");

});

server.listen(3000);