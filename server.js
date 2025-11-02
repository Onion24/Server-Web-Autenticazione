const http = require("http");
const fs = require("fs");
const path = require("path");

const hostname = '127.0.0.1';
const port = 3000;

const users = {
    "admin":"1234", 
    "user":"bishops", 
    "user2":"radix" 
}

function requestHandler(req, res) {
    if(req.url == "/"){
        const filepath = path.join(__dirname,"index.html");
        fs.readFile(filepath, (err,data) => {
            if(err){
                res.writeHead(404, {"Content-Type":"text/plain"});
                res.end("Pagina non trovata");
            }
            else{
                res.writeHead(200, {"Content-Type":"text/html"});
                res.end(data);
            }
        });
    }

    else if(req.url == "/style.css"){
        const filepath = path.join(__dirname,"style.css");
        fs.readFile(filepath, (err,data) => {
            if(err){
                res.writeHead(404, {"Content-Type":"text/plain"});
                res.end("Pagina non trovata");
            }
            else{
                res.writeHead(200, {"Content-Type":"text/css"});
                res.end(data);
            }
        });       
    }

    else if(req.url.startsWith("/login")){
        const url = new URL(req.url, `http://${req.headers.host}`);
        const username = url.searchParams.get("username");
        const password = url.searchParams.get("password");

        if(users[username] && users[username] === password){
            res.writeHead(200, {"Content-Type":"text/plain"});
            res.end(`Login effettuato come ${username}`);
        }
        else{
            res.writeHead(401, {"Content-Type":"text/plain"});
            res.end(`Username o password non corretti`);
        }
    }

    else{
        res.writeHead(404, {"Content-Type":"text/plain"});
        res.end("Pagina non trovata");    
    }
}

const server = http.createServer(requestHandler);

server.listen(port, hostname, () => {
  console.log(`Server in esecuzione a http://${hostname}:${port}/`);
});