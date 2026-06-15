import dotenv from "dotenv";
import http from "node:http";

dotenv.config();

const port = process.env.PORT || 3000;

// const server =
//     http.createServer((
//         req, res) => {
//         res.writeHead(200, {"Content-Type": "text/html; charset=utf-8"});
//         if (req.url === "/user") {
//             res.end('<h1>Hello, user!</h1>');
//         }
//         if (req.url === "/group") {
//             res.end('<h1>Hello, Group!</h1>');
//         }
//         res.end()
//     })

const server =
    http.createServer((
        req, res) => {
        res.writeHead(200, {"Content-Type": "text/plain; charset=utf-8"});
        const url = new URL(req.url, `http://${req.headers.host}`);
        const name = url.searchParams.get("name");
        res.end(`Hello, ${name}!`);
    })

//TODO: implement reresponse with JSON as a body -- {message: 'Hello, ${name}'}

server.listen(port, ()=>{
    console.log(`Server is running on port ${port}. Press Ctrl+C to stop.`);
})