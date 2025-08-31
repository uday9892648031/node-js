const http = require('http');
const age = 29;
http.createServer((req,resp)=>{
resp.setHeader("Content-Type","text/html");
    resp.write(`<h1>Hello node js age: `+age+`<h1>`);
resp.end();
}).listen(3200)