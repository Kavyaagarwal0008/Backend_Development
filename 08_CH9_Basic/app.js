// const express = require('express');
// const app = express();

// const PORT = 3002;
// app.listen(PORT, () => {
//     console.log(`Server running on address http://localhost:${PORT}`);
// });


const express = require('express');
const app = express();

app.use(express.json()); // parse JSON bodies

let users = [{ id: 1, name: 'Kavya' }];

app.get('/users', (req, res) => {
    res.json(users);
});

app.post('/users', (req, res) => {
    const newUser = { id: users.length + 1, name: req.body.name };
    users.push(newUser);
    res.status(201).json(newUser);
});

app.get('/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) return res.status(404).send('User not found');
    res.json(user);
});

app.listen(3000, () => console.log('API running on http://localhost:3000'));