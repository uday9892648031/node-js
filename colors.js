// const colors = require("colors");

// console.log(colors.red("Hello from node js..........."));
// console.log(colors.green("Hello from node js..........."));
// console.log(colors.blue("Hello from node js..........."));
// console.log(colors.yellow("Hello from node js..........."));

const http = require('http');
http.createServer((req,resp)=>{
    resp.write("<h1>Hello from node js......................!!!!!!!!!!!!!!!!</h1>")
    resp.end();
}).listen(3200)