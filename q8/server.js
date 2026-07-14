import http from "http";

const server = http.createServer((req, res) => {
    res.write("Server is running");
    res.end();
});

server.listen(8000, () => {
    console.log("Server running at http://localhost:8s000");
});