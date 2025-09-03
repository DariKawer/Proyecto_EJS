const express = require("express");
const app = express();
const PORT = 3000;

//conectamos a db
const db = require('./db');

//Configurar EJS
app.set('view engine', 'ejs');
app.set('views', './views');

//config la base de datos
app.use(express.urlencoded({ extended: true }));

//configurar archivos estaticos (CSS, JS)
//acordate de npm run dev
//--ext js,ejs,css son las extensiones de archivo
app.use(express.static('public'));

//ruta principal
app.get('/', (req,res) => {
    db.all('SELECT * FROM tareas ORDER BY fecha DESC', (err, tareas) => {
        if(err) return res.send('error de carga');
        res.render('index', {title: 'Inicio',tareas});
    });
});

// ruta para guardar las tareas
app.post('/crear', (req, res) => {
    //const {text} = req.body;
    const texto = req.body.texto;
    db.run('INSERT INTO tareas (texto) VALUES (?)', [texto], (err) => {
        if(err) return res.send('error al guardar');//console.log(err);
        res.redirect('/');
    });
});

//inciiamos el server
app.listen(PORT, () => {
    console.log(`Servidor iniciado en http://localhost:${PORT}/`)
});