import { Router } from "express";
import validateSchemaMiddleware from "../middlewares/validateSchemaMiddleware.js";
import gameController from "../controllers/gameController.js";
import gameSchema from "../schemas/gameSchema.js";

const gameRouter = Router();

gameRouter.get("/games", gameController.getGames);
gameRouter.post("/games", validateSchemaMiddleware(gameSchema), gameController.postGame);

export default gameRouter;