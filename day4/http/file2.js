import http from 'http';

const server = http.createServer((req, res) => {
    if(req.method === "GET"){
        res.write("This is GET request");
    }
    else if(req.method === "POST"){
        res.write("This is POST request")
    }
    else{
        res.write("Other HTTP method")
    }

    res.end();
})

server.listen(3000, ()=>{
    console.log("Server running on port 3000")
});