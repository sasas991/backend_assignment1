const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');

router.get('/register', userController.showRegister);
router.post('/register', userController.registerUser);
router.get('/users', userController.showUsers);

module.exports = router;
