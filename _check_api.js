const http = require('http');
http.get('http://localhost:8080/api/assets', res => {
  let body = '';
  res.on('data', c=>body+=c);
  res.on('end', ()=>{ console.log('status', res.statusCode); console.log(body); });
}).on('error', e=>console.error('err', e.message));
