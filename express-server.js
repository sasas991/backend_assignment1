const fs = require('fs');
const express = require('express');
const app = express();

app.use(express.static('public'));
app.use(express.urlencoded({ extended: false }));

function escapeHtml(text) {
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

app.get('/register', (req, res) => {
    res.sendFile(__dirname + '/public/register.html');
});

app.post('/register', (req, res) => {
    const username = req.body.username;
    const email = req.body.email;

    const validUsername = /^[A-Za-z0-9_]{3,20}$/.test(username);
    const validEmail = email && email.includes('@') && !email.includes(',');

    if (!validUsername || !validEmail) {
        return res.status(400).send('Invalid username or email');
    }

    const usersPath = __dirname + '/users.txt';

    if (fs.existsSync(usersPath)) {
        const users = fs.readFileSync(usersPath, 'utf8')
            .split('\n')
            .filter(line => line.trim() !== '');

        const userExists = users.some(user => user.split(',')[0] === username);

        if (userExists) {
            return res.status(409).send('Username already exists');
        }
    }

    fs.appendFileSync(usersPath, `${username},${email}\n`);

    res.status(201).send('Registration successful');
});

app.get('/users', (req, res) => {
    const usersPath = __dirname + '/users.txt';

    if (!fs.existsSync(usersPath)) {
        return res.send('<h1>No users yet</h1>');
    }

    const users = fs.readFileSync(usersPath, 'utf8')
        .split('\n')
        .filter(line => line.trim() !== '');

    let html = '<h1>Registered Users</h1><table border="1">';
    html += '<tr><th>Username</th><th>Email</th></tr>';

    users.forEach(user => {
        const [username, email] = user.split(',');
        html += `<tr><td>${escapeHtml(username)}</td><td>${escapeHtml(email)}</td></tr>`;
    });

    html += '</table>';

    res.send(html);
});

app.use((req, res) => {
    res.status(404).send('Page not found');
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
