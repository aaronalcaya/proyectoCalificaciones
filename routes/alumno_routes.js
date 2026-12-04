var router = require('express').Router();
var { Alumno } = require('../conexion');

// Home con 2 accesos rápidos
router.get('/', function (req, res) {
    res.render('pages/index');
});

// Mostrar formulario para registrar alumno
router.get('/insertarAlumno', function (req, res) {
    res.render('pages/insertarAlumno', { error: null, valores: {} });
});

// Guardar alumno nuevo en la BD
router.post('/guardarAlumno', function (req, res) {
    var matricula = req.body.matricula ? req.body.matricula.trim() : '';
    var u1 = req.body.unidad1 !== '' && req.body.unidad1 !== undefined ? Number(req.body.unidad1) : null;
    var u2 = req.body.unidad2 !== '' && req.body.unidad2 !== undefined ? Number(req.body.unidad2) : null;
    var u3 = req.body.unidad3 !== '' && req.body.unidad3 !== undefined ? Number(req.body.unidad3) : null;

    if (!matricula) {
        return res.render('pages/insertarAlumno', {
            error: 'La matrícula es obligatoria.',
            valores: req.body
        });
    }

    if (u1 === null && u2 === null && u3 === null) {
        return res.render('pages/insertarAlumno', {
            error: 'Debes capturar al menos una unidad de evaluación (1, 2 o 3).',
            valores: req.body
        });
    }

    var nuevoAlumno = {
        matricula: matricula,
        unidad1: u1,
        unidad2: u2,
        unidad3: u3
    };

Alumno.create(nuevoAlumno)
    .then(function () {
        res.redirect('/listarAlumnos');
    })
    .catch(function (e) {
        var mensajeError = 'Error al insertar: ' + e.message;

        if (e.name === 'SequelizeUniqueConstraintError') {
            mensajeError = 'Esa matrícula ya está registrada.';
        }

        res.render('pages/insertarAlumno', {
            error: mensajeError,
            valores: req.body
        });
    });
});

// Listar alumnos y su promedio calculado
router.get('/listarAlumnos', function (req, res) {
    Alumno.findAll()
        .then(function (data) {
            res.render('pages/listarAlumnos', { alumnos: data, error: null });
        })
        .catch(function (e) {
            res.status(500).send('No se pudo acceder a listar alumnos: ' + e.message);
        });
});

// Buscar un alumno para modificar
router.get('/buscarAlumno/:id', function (req, res) {
    Alumno.findByPk(req.params.id)
        .then(function (data) {
            if (!data) {
                return res.status(404).send('Alumno no encontrado');
            }
            res.render('pages/modificarAlumno', { alumno: data, error: null });
        })
        .catch(function (e) {
            res.status(500).send('Error al buscar alumno: ' + e.message);
        });
});

// Guardar cambios de un alumno
router.post('/modificarAlumno', function (req, res) {
    var id = req.body.id;
    var matricula = req.body.matricula ? req.body.matricula.trim() : '';
    var u1 = req.body.unidad1 !== '' && req.body.unidad1 !== undefined ? Number(req.body.unidad1) : null;
    var u2 = req.body.unidad2 !== '' && req.body.unidad2 !== undefined ? Number(req.body.unidad2) : null;
    var u3 = req.body.unidad3 !== '' && req.body.unidad3 !== undefined ? Number(req.body.unidad3) : null;

    if (!matricula) {
        return Alumno.findByPk(id).then(function (data) {
            res.render('pages/modificarAlumno', {
                alumno: data,
                error: 'La matrícula es obligatoria.'
            });
        });
    }

    if (u1 === null && u2 === null && u3 === null) {
        return Alumno.findByPk(id).then(function (data) {
            res.render('pages/modificarAlumno', {
                alumno: data,
                error: 'Debes dejar al menos una unidad de evaluación con calificación.'
            });
        });
    }

    var alumnoModificado = {
        matricula: matricula,
        unidad1: u1,
        unidad2: u2,
        unidad3: u3
    };

    Alumno.update(alumnoModificado, {
        where: { id: id }
    })
        .then(function () {
            res.redirect('/listarAlumnos');
        })
        .catch(function (e) {
            var mensajeError = 'Error al modificar: ' + e.message;

            if (e.name === 'SequelizeUniqueConstraintError') {
                mensajeError = 'Esa matrícula ya está registrada.';
            }

            res.render('pages/modificarAlumno', {
                alumno: { id: id },
                error: mensajeError
            });
        });
});

// Eliminar alumno
router.get('/eliminarAlumno/:id', function (req, res) {
    Alumno.destroy({
        where: { id: req.params.id }
    })
        .then(function () {
            res.redirect('/listarAlumnos');
        })
        .catch(function (e) {
            res.status(400).send('Error al eliminar: ' + e.message);
        });
});

module.exports = router;