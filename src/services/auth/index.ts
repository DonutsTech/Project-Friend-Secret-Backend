import { StatusCodes } from "http-status-codes";
import { CustomError } from "../../error";
import { User } from "../../generated/prisma/client";
import jwt from "jsonwebtoken";
import { RegisterUser } from "../../@types/user";
import { userService } from "../user";
import { chocolatePreferenceModel } from "../../models/chocolatePreference";
import { chocolatePreferenceService } from "../chocolatePreference";
import { Payload } from "../../@types/payload";

class AuthService {
  createToken(id: string) {
    const payload = { sub: id };
    const token = jwt.sign(payload, process.env.JWT_SECRET!, { expiresIn: '1d' });
    return token;
  }

  checkToken(token: string): Payload {
    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET!) as Payload;
      return payload;
    } catch (error) {
      throw new CustomError('Invalid token', StatusCodes.UNAUTHORIZED);
    }
  }

  async register(data: RegisterUser) {
    try {
      const existingUser = await userService.findByEmail(data.email);

      if (existingUser) {
        throw new CustomError('User already exists', StatusCodes.CONFLICT);
      }

      if (data.likesChocolate === undefined && data.likesNoChocolate === undefined) {
        throw new CustomError('At least one chocolate preference must be specified', StatusCodes.BAD_REQUEST);
      }

      const user = await userService.create({
        email: data.email,
        name: data.name
      });

      if (!user) {
        throw new CustomError('Failed to create user', StatusCodes.INTERNAL_SERVER_ERROR);
      }

      const chocolate = await chocolatePreferenceModel.create({
        likesChocolate: data.likesChocolate,
        likesNoChocolate: data.likesNoChocolate,
        notes: data.notes,
        user: {
          connect: {
            id: user.id
          }
        }
      });

      return {
        user: user,
        chocolate: chocolate
      };
    } catch (error) {
      throw new CustomError('Failed to register user', StatusCodes.INTERNAL_SERVER_ERROR);
    }
  }

  async login({ email, password }: { email: string, password: string }) {
    try {
      const user = await userService.findByEmail(email);

      if (!user) {
        throw new CustomError('User not found', StatusCodes.NOT_FOUND);
      }

      if (password !== 'Mocidade2026') {
        throw new CustomError('Invalid password', StatusCodes.UNAUTHORIZED);
      }

      const token = this.createToken(user.id);

      return {
        token: token,
        user: user
      };
    } catch (error) {
      throw new CustomError('Failed to login', StatusCodes.INTERNAL_SERVER_ERROR);
    }
  }
}

export const authService = new AuthService();
