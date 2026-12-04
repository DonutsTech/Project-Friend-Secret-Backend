import Joi from "joi";

export const registerSchema = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  likesChocolate: Joi.string().required(),
  likesNoChocolate: Joi.string().required(),
  notes: Joi.string().optional(),
});

export default registerSchema;
