console.log("welcome to java script");
//create server
const http = require("http");

//callback function

const server = http.createServer((req,res)=> {
    
    res.write("Hello my first server");
    res.end();

});

//start server

server.listen(2025);