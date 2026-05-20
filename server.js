const express = require('express');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

const db = new sqlite3.Database('./database.db');

db.serialize(() => {

    db.run(`
        CREATE TABLE IF NOT EXISTS clientes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT,
            telefono TEXT
        )
    `);

});

app.post('/guardar', (req, res) => {

    const { nombre, telefono } = req.body;

    db.run(
        'INSERT INTO clientes(nombre, telefono) VALUES (?, ?)',
        [nombre, telefono],
        function(err) {

            if (err) {
                return res.status(500).send(err.message);
            }

            res.send({
                mensaje: 'Cliente guardado',
                id: this.lastID
            });

        }
    );

});

app.get('/clientes', (req, res) => {

    db.all('SELECT * FROM clientes', [], (err, rows) => {

        if (err) {
            return res.status(500).send(err.message);
        }

        res.json(rows);

    });

});

// app.listen(PORT, () => {
//     console.log(`Servidor funcionando en http://localhost:${PORT}`);
// });
app.listen(3000, '0.0.0.0', () => {
    console.log('Servidor funcionando en puerto 3000');
});