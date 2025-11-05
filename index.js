const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 7777;

app.use(express.json());

const MONGO_URL = 'mongodb+srv://TareaCrud:123CRUD123@tarea.fksmj4h.mongodb.net/?appName=tarea';

mongoose.connect(MONGO_URL)
    .then(()=> console.log("conectado a mongoDB"))
    .catch((err)=> console.error("no se conecto", err));

const NotaSchema = new mongoose.Schema({
    titulo: {
        type: String,
        required: true
    },
    contenido: {
        type: String,
        required: true
    },
    fechaCreacion: {
        type: Date,
        default: Date.now
    }
});

const Nota = mongoose.model('Nota', NotaSchema);

app.get('/', (req, res) => {
    res.send('serviciofunciona');
});


app.post('/nota/nueva', async (req, res) => {
    try {
        const { titulo, contenido } = req.body;

        if(!titulo){
            return res.status(400).json({ error: 'el campo requiere titulo'});
        }
        const nuevaNota = new Nota({ titulo, contenido });

        const notaGuardada = await nuevaNota.save();
        res.status(201).json(notaGuardada);
    } catch (error) {
        res.status(500).json({ error: "error al crear la nota: " + error.message });
    }
});

app.get('/nota/ver/:id', async (req,res)=>{
    try {
        const id = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ error: 'ID de nota no valido' });
        }

        const nota = await Nota.findById(id);
        if (!nota) {
            return res.status(404).json({ error: 'nota no encontrada' });
        }

        res.status(200).json(nota);
    } catch (error) {
        res.status(500).json({ error: "error al obtener la nota: " + error.message });
    }
});

app.delete('/nota/borrar/:id', async (req, res) => {
    try {
        const id = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ error: 'ID de nota no valido' });
        }
         
        const notaEliminada = await Nota.findByIdAndDelete(id);
        if (!notaEliminada) {
            return res.status(404).json({ error: 'nota no encontrada' });
        }
        res.status(200).json({ message: 'nota eliminada correctamente' });
    } catch (error) {
        res.status(500).json({ error: "error al eliminar la nota: " + error.message });
    }
});


app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});