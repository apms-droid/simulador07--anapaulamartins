const { Router } = require("express");

const moviesControllers = require("../controllers/movies.controllers");

const router = Router();


router.get("/movies", moviesControllers.list);
router.get("/movies/:id", moviesControllers.getById);
router.post("/movies", moviesControllers.create);
router.put("/movies/:id", moviesControllers.update); 
router.delete("/movies/:id", moviesControllers.remove);

module.exports = router;