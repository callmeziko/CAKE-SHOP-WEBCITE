
const fs = require('fs');
const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/users', (req, res) => {
    fs.readFile('users.txt', 'utf8', (err, data) => {
        if (err) {
            return res.status(500).send('Error reading users file.');
        }
        res.send(data);
    });
});

app.post('/users', (req, res) => {
    const user = req.body.user;
    fs.appendFile('users.txt', user + '\n', err => {
        if (err) {
            return res.status(500).send('Error writing to users file.');
        }
        res.send('User added.');
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
