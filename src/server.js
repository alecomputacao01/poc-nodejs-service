import { createServer } from 'node:http';

export function handler(req, res) {
  if (req.url === '/health') {
    res.writeHead(200, { 'content-type': 'application/json' });
    return res.end(JSON.stringify({ status: 'UP' }));
  }
  if (req.url === '/hello') {
    res.writeHead(200, { 'content-type': 'application/json' });
    return res.end(JSON.stringify({ message: 'hello from agent:multica' }));
  }
  res.writeHead(404).end();
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  createServer(handler).listen(3000, '0.0.0.0');
}
