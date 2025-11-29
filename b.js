const http = require('http');

http.createServer((req, res) => {
res.write('Hello, this is the response body');
res.end();
}).listen(3000);
