//Core Module
const path = require('path')

//External Module
const express = require('express');

//local Module
const storeRouter = require('./routes/storeRouter');
const hostRouter = require('./routes/hostRouter');
const errorsController = require('./controllers/errors')

const app = express();

app.set('view engine','ejs');
app.set('views' , 'views'); //name of html folder

const rootDir = require("./utils/pathUtil");

//Ordering is very imp 

app.use(express.static(path.join(rootDir,'public')));

app.use(express.urlencoded());

app.use(storeRouter);

app.use('/host',hostRouter);

//Adding 404
app.use(errorsController.pageNotFound);

const PORT = 3000;
app.listen(PORT , () => {
    console.log(`Server running at http://localhost:${PORT}`);
});