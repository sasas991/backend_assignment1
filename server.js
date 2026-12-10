const http=require('http');
const server=http.createServer((req, res) => {
    const url=req.url;
    console.log(url);
    if (url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end('<h1>Home page</h1>');
    }
    else if (url === '/about') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end('<h1>About us</h1><p>Group members: Aldiyar, Abish, Aidar</p>');
    }
    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Page not found');
    }
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
