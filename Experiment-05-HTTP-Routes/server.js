import http from 'node:http';
let students = [{ id: 1, name: 'Aarav', age: 20 }];
const send = (res, status, data) => {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
};
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const parts = url.pathname.split('/').filter(Boolean);
  try {
    if (parts[0] !== 'students') return send(res, 404, { message: 'Route not found' });
    if (req.method === 'GET' && parts.length === 1) return send(res, 200, students);
    if (req.method === 'POST' && parts.length === 1) {
      const body = await readBody(req);
      if (!body.name || !Number.isFinite(Number(body.age))) return send(res, 400, { message: 'name and numeric age are required' });
      const student = { id: Date.now(), name: body.name, age: Number(body.age) };
      students.push(student);
      return send(res, 201, student);
    }
    if (parts.length === 2 && ['PUT', 'DELETE'].includes(req.method)) {
      const id = Number(parts[1]);
      const index = students.findIndex(s => s.id === id);
      if (index < 0) return send(res, 404, { message: 'Student not found' });
      if (req.method === 'DELETE') {
        students.splice(index, 1);
        return send(res, 200, { message: 'Student deleted' });
      }
      const body = await readBody(req);
      students[index] = { ...students[index], ...body, id };
      return send(res, 200, students[index]);
    }
    return send(res, 404, { message: 'Route not found' });
  } catch (error) {
    return send(res, 400, { message: error.message || 'Invalid request' });
  }
});
function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', chunk => raw += chunk);
    req.on('end', () => {
      try { resolve(raw ? JSON.parse(raw) : {}); }
      catch { reject(new Error('Invalid JSON body')); }
    });
    req.on('error', reject);
  });
}
server.listen(3000, () => console.log('Student routes running at http://localhost:3000'));
