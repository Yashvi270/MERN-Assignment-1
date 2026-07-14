var http=require('http')
const fs= require('fs')

http.createServer((req,res)=>{
    if(req.url==="/gethello" && req.method==="GET"){
        res.writeHead(200,{'content-type':'text/plain'})
        res.end("Hello NodeJS!")
    }

    else if(req.url==="/"){
        fs.readFile("index.html",(err,data)=>{
            res.writeHead(200,{'content-type':'text/html'})
            res.end(data)
        })
    }
}).listen(8000)

