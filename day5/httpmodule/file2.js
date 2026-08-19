import http from "http";

const server = http.createServer((req, res) => {
    if(req === "/"){
        res.write("Home Page");
    }
    else if(req.url === "/about"){
        res.write("About");
    }
    else if(req.url === "/contatct"){
        res.write("/contact");
    }
    else {
        res.write("404 Page Not Found");
    }

    res.end();
})

server.listen(3000, ()=>{
    console.log("Server is running");
})