const http=require('http');
const fs=require('fs');
const path=require('path');


function escapeHtml(text) {
    return text.replace(/[&<>]/g, char => {
        const entities = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;'
        };

        return entities[char];
    });
}

const server=http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/register') {
      const filePath=path.join(__dirname, 'public', 'register.html');

      const html=fs.readFileSync(filePath, 'utf8');

      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(html);
  }
  else if (req.method === 'GET' && req.url === '/style.css') {
      const filePath=path.join(__dirname, 'public', 'style.css');

      const css=fs.readFileSync(filePath, 'utf8');

      res.writeHead(200, { 'Content-Type': 'text/css' });
      res.end(css);
  }
  else if (req.method === 'POST' && req.url === '/register') {
      let body = '';

      req.on('data', chunk => {
          body += chunk;
      });

    req.on('end', () => {
      const params=new URLSearchParams(body);
      const username=params.get('username');
      const email=params.get('email');
      const validUsername=/^[A-Za-z0-9_]{3,20}$/.test(username || '');

      const validEmail=email && email.includes('@') && !email.includes(',');

      if (!validUsername || !validEmail) {
          res.writeHead(400, { 'Content-Type': 'text/plain' });
          res.end('Invalid username or email');
          return;
      }




      const usersPath=path.join(__dirname, 'users.txt');

      let users=[];

      if (fs.existsSync(usersPath)) {
          users = fs.readFileSync(usersPath, 'utf8')
              .split('\n')
              .filter(line => line.trim() !== '');
      }

      const usernameExists=users.some(user => {
          return user.split(',')[0] === username;
      });

      if (usernameExists) {
          res.writeHead(409, { 'Content-Type': 'text/plain' });
          res.end('Username already exists');
          return;
      }


      fs.appendFileSync(usersPath, `${username},${email}\n`);

      res.writeHead(201, { 'Content-Type': 'text/plain' });
      res.end('Registration successful');

      });
  }
  else if (req.method === 'GET' && req.url === '/users') {
      const usersPath = path.join(__dirname, 'users.txt');

      if (!fs.existsSync(usersPath)) {
          res.writeHead(200, { 'Content-Type': 'text/html' });
          res.end('<h1>No users yet</h1>');
          return;
      }

      const users = fs.readFileSync(usersPath, 'utf8')
          .split('\n')
          .filter(line => line.trim() !== '');

      let html = `
          <h1>Registered users</h1>
          <table border="1">
              <tr>
                  <th>Username</th>
                  <th>Email</th>
              </tr>
      `;

      users.forEach(user => {
          const [username, email] = user.split(',');

          html += `
              <tr>
                  <td>${escapeHtml(username)}</td>
                  <td>${escapeHtml(email)}</td>
              </tr>
          `;
      });

      html += '</table>';

      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(html);
  }
});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
