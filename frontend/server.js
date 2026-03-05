const http = require('http');
const API_URL = process.env.API_URL || 'http://platformops-api:8080';

http.createServer(async (req, res) => {
  if (req.url === '/health') {
    res.writeHead(200); res.end(JSON.stringify({status:'ok',service:'frontend'}));
    return;
  }
  const data = await fetch(`${API_URL}/data`).then(r=>r.json());
  res.writeHead(200, {'Content-Type':'text/html'});
  res.end(`<h1>PlatformOps</h1><pre>${JSON.stringify(data,null,2)}</pre>`);
}).listen(3000);
console.log('Frontend running on :3000');
