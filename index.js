const express = require('express');
const app = express();
const path = require('path');
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views')); 
app.get('/', (req, res) => {
    res.render('pages/planetas');
    console.log('1 página cargada');
});
const server = app.listen(4000, function () {
    console.log('listen to port 4000');
    console.log('Hola mundo');
});