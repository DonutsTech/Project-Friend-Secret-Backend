import { RegisterUser } from "../../@types/user";
import { Prisma } from "../../generated/prisma/client";
import { userModel } from "../../models/user";
import { chocolatePreferenceService } from "../chocolatePreference";

class UserService {
  async create(data: Prisma.UserCreateInput) {
    try {
      const user = await userModel.create({
        data
      });
      return user;
    } catch (error) {
      throw error;
    }
  }

  async findByEmail(email: string) {
    try {
      const user = await userModel.findBy({ email });
      return user;
    } catch (error) {
      throw error;
    }
  }

  async findById(id: string) {
    try {
      const user = await userModel.findBy({ id });
      return user;
    } catch (error) {
      throw error;
    }
  }

  async ListUser() {
    try {
      const users = await userModel.findAll();
      return users;
    } catch (error) {
      throw error;
    }
  }

  async editUser(id: string, data: RegisterUser) {
    try {
      const user = await userModel.update(id, {
        name: data.name
      });

      const cocholatePreference = await chocolatePreferenceService.findBy(user.id);

      if (!cocholatePreference) {
        throw new Error('Chocolate preference not found');
      }

      await chocolatePreferenceService.update(cocholatePreference.id, {
        likesChocolate: data.likesChocolate,
        likesNoChocolate: data.likesNoChocolate,
        userId: user.id,
        notes: data.notes
      });

      return user;
    } catch (error) {
      throw error;
    }
  }
}

export const userService = new UserService();
