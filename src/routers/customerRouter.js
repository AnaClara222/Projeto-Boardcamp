import { Router } from "express";
import validateSchemaMiddleware from "../middlewares/validateSchemaMiddleware.js";
import customerController from "../controllers/customerController.js";
import customerSchema from "../schemas/customerSchema.js";

const customerRouter = Router();

customerRouter.get("/customers", customerController.getCustomers);
customerRouter.get("/customers/:id", customerController.getCustomerById);
customerRouter.post(
  "/customers",
  validateSchemaMiddleware(customerSchema),
  customerController.postCustomer
);

export default customerRouter;
