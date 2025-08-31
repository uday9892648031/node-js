const http = require('http');
const userData = [
    {
        name:'sam',
        age:24,
        email:'sam@test.com'
    },
    {
        name:'john',
        age:25,
        email:'john@test.com'
    },
    {
        name:'peter',
        age:26,
        email:'peter@test.com'
    }
]

http.createServer((req,resp)=>{
    resp.setHeader("Content-Type","application/json")
resp.write(JSON.stringify(userData))
resp.end()
}).listen(3200)