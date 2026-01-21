const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Middleware to parse JSON bodies
app.use(express.json());
app.use(express.static(__dirname));

// API Endpoint to receive orders
app.post('/api/order', (req, res) => {
    const order = req.body;
    console.log('--------------------------------------------------');
    console.log('📦 NEW ORDER RECEIVED');
    console.log('--------------------------------------------------');
    console.log(`Flower:   ${order.flower}`);
    console.log(`Price:    ₹${order.price}`);
    console.log(`Customer: ${order.name}`);
    console.log(`Address:  ${order.address}`);
    console.log(`Contact:  ${order.mobile}`);
    console.log('--------------------------------------------------');

    // Here you would typically save to a database
    res.json({ success: true, message: 'Order received by server' });
});

// API Endpoint for Login
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    console.log(`Login attempt: ${username}`);

    if (username === "admin" && password === "1234") {
        res.json({ success: true, message: 'Login successful' });
    } else {
        res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
});

// API Endpoint for Sign Up
app.post('/api/signup', (req, res) => {
    const { fullname, username, password } = req.body;
    console.log('--------------------------------------------------');
    console.log('👤 NEW USER REGISTRATION');
    console.log('--------------------------------------------------');
    console.log(`Name:     ${fullname}`);
    console.log(`Username: ${username}`);
    console.log('--------------------------------------------------');

    res.json({ success: true, message: 'Account created successfully!' });
});

// Route for the home page (optional, handled by static)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
    console.log(`Open your browser and navigate to http://localhost:${port} to view the site.`);
});
