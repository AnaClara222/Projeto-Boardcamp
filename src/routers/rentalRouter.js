import { Router } from "express";
import validateSchemaMiddleware from "../middlewares/validateSchemaMiddleware.js";
import rentalSchema from "../schemas/rentalSchema.js";
import rentalController from "../controllers/rentalController.js";

const rentalRouter = Router();

rentalRouter.get("/rentals", rentalController.getRentals);
rentalRouter.post(
  "/rentals",
  validateSchemaMiddleware(rentalSchema),
  rentalController.postRental
);

rentalRouter.post("/rentals/:id/return", rentalController.returnRental);
rentalRouter.delete("/rentals/:id", rentalController.deleteRental);

export default rentalRouter;
