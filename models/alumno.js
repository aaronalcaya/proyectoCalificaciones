var { DataTypes } = require('sequelize');

module.exports = function (sequelize) {
    var Alumno = sequelize.define('Alumno', {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        matricula: {
            type: DataTypes.STRING(10), // no encontre la forma de restringir que solo se introduzcan numeros.
            allowNull: false,
            unique: true // cuando se intenta insertar un registro con una matricula que ya existe, se genera un error de tipo en que el ID se registra como una entrada
                         // vacia, entonces al hacer otro registro se hace con un ID mayor que el que le corresponde, (si le tocaba el 3, se hace con el 4, no se como solucionarlo)
        },
        unidad1: {
            type: DataTypes.FLOAT,
            allowNull: true
        },
        unidad2: {
            type: DataTypes.FLOAT,
            allowNull: true
        },
        unidad3: {
            type: DataTypes.FLOAT,
            allowNull: true
        },
        promedio: {
            type: DataTypes.VIRTUAL,
            get: function () {
                var suma = 0;
                var cantidad = 0;

                if (this.unidad1 !== null && this.unidad1 !== undefined) {
                    suma = suma + Number(this.unidad1);
                    cantidad = cantidad + 1;
                }
                if (this.unidad2 !== null && this.unidad2 !== undefined) {
                    suma = suma + Number(this.unidad2);
                    cantidad = cantidad + 1;
                }
                if (this.unidad3 !== null && this.unidad3 !== undefined) {
                    suma = suma + Number(this.unidad3);
                    cantidad = cantidad + 1;
                }

                if (cantidad === 0) {
                    return '-';
                }

                return (suma / cantidad).toFixed(2);
            }
        }
    }, {
        tableName: 'alumnos',
        timestamps: false
    });

    return Alumno;
};