const http = require('http');

http.createServer((req,resp)=>{
console.log(req.url)
resp.setHeader("Content-Type","text/html");
if(req.url == '/'){
resp.write("<h1>Login Page</h1>");
}
else if(req.url == '/home'){
    resp.write("<h1>Home Page</h1");
}
else{
    resp.write("<h1>Page not found</h1>")
}
resp.end();
}).listen(3200)