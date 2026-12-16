const express = require('express');
const app = express();

const userRoutes = require('./routes/userRoutes');

app.use(express.static('public'));
app.use(express.urlencoded({ extended: false }));

app.use('/', userRoutes);

app.use((req, res) => {
    res.status(404).send('Page not found');
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
