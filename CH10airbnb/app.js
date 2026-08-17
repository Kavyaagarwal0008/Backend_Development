// Core module 
const path = require('path');

//external module
const express = require('express');
const app = express();

//local module
const userRouter = require("./routes/userRouter");
const hostRouter = require("./routes/hostRouter");
const rootdir = require("./utils/pathUtil");

// in place of body-parser
app.use(express.urlencoded());
app.use(userRouter);
app.use("/host", hostRouter);


app.use((req, res, next) => {
    res.sendFile(path.join(rootdir, 'views', '404.html'));
    //res.status(404).send("<h1>404 Your page does not exists!!!</h1>");
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on address http://localhost:${PORT}`);
});