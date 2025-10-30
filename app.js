const express = require('express');
const numerosRouter = require('./src/routes/numerosRouter.js');

const app = express();

app.use(express.json());


app.get('/', (req, res) => {
  res.send('Servidor funcionando');
});


app.use('/numeros', numerosRouter);


app.use((err, req, res, next) => {
  console.error('Error capturado:', err.message);
  res.status(500).json({ error: err.message });
});

module.exports = app;
