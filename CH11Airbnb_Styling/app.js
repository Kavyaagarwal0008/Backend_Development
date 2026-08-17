// Core module 
const path = require('path');

//external module
const express = require('express');


//local module
const userRouter = require("./routes/userRouter");
const hostRouter = require("./routes/hostRouter");
const rootdir = require("./utils/pathUtil");
const app = express();

// in place of body-parser
app.use(express.static(path.join(rootdir, 'public')));
app.use(express.urlencoded());
app.use(userRouter);
app.use("/host", hostRouter);


app.use((req, res, next) => {
    res.status(404).sendFile(path.join(rootdir, 'views', '404.html'));
    //res.status(404).send("<h1>404 Your page does not exists!!!</h1>");
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on address http://localhost:${PORT}`);
});