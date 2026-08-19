import http from 'http';

const server = http.createServer((req, res) =>{
    res.end("Hello from Node JS");
})

server.listen(3000, () => {
    console.log("Server started on port 3000");
})