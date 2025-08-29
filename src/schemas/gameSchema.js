import Joi from "joi";

const gameSchema = Joi.object({
  name: Joi.string().required().min(1),
  image: Joi.string().required(),
  stockTotal: Joi.number().integer().greater(0).required(),
  pricePerDay: Joi.number().integer().greater(0).required()
});

export default gameSchema;