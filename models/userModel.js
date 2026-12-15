const fs = require('fs');
const path = require('path');

const usersPath = path.join(__dirname, '..', 'users.txt');

function validateUser(username, email) {
    const validUsername = /^[A-Za-z0-9_]{3,20}$/.test(username);
    const validEmail = email && email.includes('@') && !email.includes(',');

    return validUsername && validEmail;
}

function getUsers() {
    if (!fs.existsSync(usersPath)) {
        return [];
    }

    const data = fs.readFileSync(usersPath, 'utf8');

    return data
        .split('\n')
        .filter(line => line.trim() !== '')
        .map(line => {
            const [username, email] = line.split(',');
            return { username, email };
        });
}

function usernameExists(username) {
    const users = getUsers();

    return users.some(user => user.username === username);
}

function addUser(username, email) {
    fs.appendFileSync(usersPath, `${username},${email}\n`);
}

module.exports = {
    validateUser,
    getUsers,
    usernameExists,
    addUser
};
