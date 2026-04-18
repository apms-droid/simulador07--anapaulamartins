
let movies = [];
let lastId = 0;

// [GET] Listar todos
const list = (request, response) => {
    response.json(movies); // Retorna o array, não a string "movies"
};

// [POST] Criar
const create = (request, response) => {
    const { title, description, year, genres, image, video } = request.body;    

    lastId++; 

    const newFilm = {
        id: lastId, 
        title,
        description,
        year,
        genres,
        image,
        video,
    };

    movies.push(newFilm);
    response.status(201).json(newFilm);
};

// [PUT] Atualizar
const update = (request, response) => {
   const { id } = request.params;
   const { title, description, year, genres, image, video } = request.body;
   
   const moviesIndex = movies.findIndex(f => f.id === Number(id));

    if (moviesIndex === -1) {
        return response.status(404).json({ message: "Filme não encontrado" });
    }
        
    const updatedMovie = {
        id: Number(id),
        title,
        description,
        year,
        genres,
        image,
        video,
    };

    movies[moviesIndex] = updatedMovie;
    response.json(updatedMovie);
};

// [DELETE] Remover
const remove = (request, response) => {
    const { id } = request.params; 
    const moviesIndex = movies.findIndex(f => f.id === Number(id));
    
    if (moviesIndex === -1) {
       return response.status(404).json({ message: "Filme não encontrado" });
    }

    movies.splice(moviesIndex, 1);
    response.json({ message: "Filme deletado com sucesso" });
};

// Função getById (que estava faltando e dando erro no seu terminal)
const getById = (request, response) => {
    const { id } = request.params;
    const movie = movies.find(f => f.id === Number(id));
    if (!movie) return response.status(404).json({ message: "Filme não encontrado" });
    response.json(movie);
};

// Exportando as funções para o movies.routes.js usar
module.exports = {
    list,
    getById,
    create,
    update,
    remove
};