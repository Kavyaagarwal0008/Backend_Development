const http = require('http');

// create the server

const server = http.createServer((req, res) => {
    res.write("Hello, Welcome to my First Node.js Server !");
    res.end();
});

const PORT = 8000;
server.listen(PORT, () => {
    console.log(`Server running on address http://localhost:${PORT}`);
});