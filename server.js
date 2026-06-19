import http from 'http';
import fs from 'fs/promises';
import url from 'url';
import path from 'path';
import { throws } from 'assert';
const PORT = process.env.PORT;

// filename and path
const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log(__filename, __dirname);

const server = http.createServer( async (req, res) => {
    try{
        // check if request is GET
        if(req.method === "GET") {
            let filePath;
            if(req.url === "/"){
                filePath = path.join(__dirname, "public", "index.html");
            } else if(req.url === "/about") {
                filePath = path.join(__dirname, "public", "about.html");
            } else {
                res.statusCode = 404;
                res.end("Not Found!");
            }
            
            const data = await fs.readFile(filePath);
            res.setHeader("Content-Type", "text/html");
            res.write(data);
            res.end();
        } else {
            res.statusCode = 403;
            res.end("Method not Allowed!");
        }
    } catch (error) {
        res.statusCode = 500;
        res.end("Server Error!");
    }
    

    // res.setHeader('Content-Type', 'text/html')
    // // res.write("Hello Welcome to HTTP Modeule code, Kammu");
    // res.writeHead(200, { 'Content-Type': 'text/html' });
    // res.end("<h1>Hello Welcome to HTTP Modeule code, Kammmu</h1>");
    // res.end(JSON.stringify({ message : 'server error!' }));
});

server.listen(PORT, () =>{
    console.log(`Server is running on port ${PORT}`)
});