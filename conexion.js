var Sequelize = require('sequelize');
var definirAlumno = require('./models/alumno');

var conexion = new Sequelize('proyectoAW', 'LcM4cwGqAU7SJ8X.root', 'GvLl8JBECo58tGOf', {
    host: 'gateway01.us-west-2.prod.aws.tidbcloud.com',
    port: 4000,
    dialectOptions: {
ssl: {
minVersion: 'TLSv1.2',
rejectUnauthorized: true
    }
    }
});

var Alumno = definirAlumno(conexion);

conexion.sync({ force: false })
    .then(function () {
        console.log('Conectado exitosamente a la base de datos');
    })
    .catch(function (e) {
        console.log('Error al conectarse a la base de datos: ' + e);
    });

module.exports = {
    Alumno: Alumno
};
