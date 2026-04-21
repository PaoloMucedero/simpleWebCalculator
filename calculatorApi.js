const express = require('express');
const app = express();
const path = require('path');

app.use(express.json()); // Per leggere i dati JSON inviati dal browser
app.use(express.static('public'));
// Serve la pagina HTML principale
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});


// Endpoint API per il calcolo
app.post('/api/somma', (req, res) => {
    const { n1, n2 } = req.body;
    const risultato = Number(n1) + Number(n2);
    res.json({ risultato });
});

app.post('/api/sottrazione', (req, res) => {
    const { n1, n2 } = req.body;
    const risultato = Number(n1) - Number(n2);
    res.json({ risultato });
});

app.post('/api/moltiplicazione', (req, res) => {
    const { n1, n2 } = req.body;
    const risultato = Number(n1) * Number(n2);
    res.json({ risultato });
});

app.post('/api/divisione', (req, res) => {
    const { n1, n2 } = req.body;
    const risultato = Number(n1) / Number(n2);
    res.json({ risultato });
});

app.listen(3000, () => console.log('Server attivo su http://localhost:3000'));
