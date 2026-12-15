const path = require('path');
const userModel = require('../models/userModel');
const pages = require('../views/pages');

function showRegister(req, res) {
    res.sendFile(path.join(__dirname, '..', 'public', 'register.html'));
}

function registerUser(req, res) {
    const { username, email } = req.body;

    if (!userModel.validateUser(username, email)) {
        return res.status(400).send('Invalid username or email');
    }

    if (userModel.usernameExists(username)) {
        return res.status(409).send('Username already exists');
    }

    userModel.addUser(username, email);

    res.status(201).send('Registration successful');
}

function showUsers(req, res) {
    const users = userModel.getUsers();

    res.send(pages.usersPage(users));
}

module.exports = {
    showRegister,
    registerUser,
    showUsers
};
