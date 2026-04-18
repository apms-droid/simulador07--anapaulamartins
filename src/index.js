const express = require('express');

const moviesRoutes = require('./routes/movies.routes');

const app = express();

const PORT = 3333;

const movies = [];

app.use(express.json());
app.use(moviesRoutes);

// Fechamento correto do servidor
app.listen(PORT, () => {
    console.log(`🚀 Api running on port ${PORT}`);
});