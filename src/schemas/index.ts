import type { ObjectSchema } from "joi";
import registerSchema from "./auth/register";
import loginSchema from "./auth/login";

const schemas: { [key: string]: ObjectSchema } = {
  register: registerSchema,
  login: loginSchema,
};

export default schemas;
