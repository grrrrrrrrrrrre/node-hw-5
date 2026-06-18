import dotenv from "dotenv";
import http from "node:http";

dotenv.config();

const port = process.env.PORT || 3000;

const server =
    http.createServer((
        req, res) => {
        res.writeHead(200, {"Content-Type": "application/json; charset=utf-8"});
        const url = new URL(req.url, `http://${req.headers.host}`);
        const message = `Hello, ${url.searchParams.get("name")}!`
        const response = {message};
        res.end(JSON.stringify(response));
    })

//TODO: implement reresponse with JSON as a body -- {message: 'Hello, ${name}'}

server.listen(port, ()=>{
    console.log(`Server is running on port ${port}. Press Ctrl+C to stop.`);
})