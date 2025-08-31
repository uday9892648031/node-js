const http = require('http');

const args = process.argv;
console.log(args)
const port = args[2];

http.createServer((req,resp)=>{
resp.setHeader("Content-Type","text/html");
resp.write("<h1>Hello from node js</h1>");
resp.end();
}).listen(port)
