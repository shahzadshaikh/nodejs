const http = require("http");

const server = http.createServer((req, res) => {

    res.writeHead(200, {
        "Content-Type": "text/html"
    });

    res.write(`
        <h1>Welcome to Node.js</h1>
        <p>This is an HTML response.</p>
        <button>Click Me</button>
    `);

    res.end();
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});