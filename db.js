//Haciendo Referencia a la Dependencia -> mysql2
const mysql = require('mysql2');

//Configurar la conexión
const connection = mysql.createConnection({
  host: '127.0.0.1',      // o IP del servidor MySQL
  user: 'root',     // por ejemplo: 'root'
  password: '123456',
  database: 'NodeDb'
});

//Iniciar la conexión
connection.connect(err => {
  if (err) {
    console.error('Error al conectar a MySQL:', err);
    return;
  }
  console.log('Conexión a MySQL establecida');
});

//Exporar la conexión
module.exports = connection;