var express = require('express');
var alumnoRoutes = require('./routes/alumno_routes');

var app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.use('/', alumnoRoutes);

var port = process.env.port || 3000;
app.listen(port, function () {
    console.log('servidor iniciado en el puerto: ' + port);
});