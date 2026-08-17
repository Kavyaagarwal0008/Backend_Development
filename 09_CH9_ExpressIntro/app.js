//external module
const express = require('express');
//Local Module
const requestHandler = require('./user');
const app = express();

// adding middleware 
app.use("/", (req, res, next) => {
    console.log("Came in first middleware", req.url, req.method);
    next();

});

app.use("/submit-details", (req, res, next) => {
    console.log("Came in Second Middleware ", req.url, req.method);
    res.send("<p> My self Kavya Agarwal || Aspiring Machine Learning Engineer</p>");
});
const PORT = 3002;
app.listen(PORT, () => {
    console.log(`Server running on address http://localhost:${PORT}`);
});