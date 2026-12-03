import { prisma } from "../../prisma";
import type { Prisma } from "../../generated/prisma/client";

class UserModel {
  async create(data: Prisma.UserCreateArgs) {
    try {
      return await prisma.user.create(
        data,
      );
    } catch (error) {
      throw { message: 'Failed to create user', error };
    }
  }

  async findBy(where: Prisma.UserWhereUniqueInput) {
    try {
      return await prisma.user.findUnique({
        where,
        include: {
          preference: true,
          gaveTo: {
            include: {
              receiver: {
                select: {
                  id: true,
                  name: true,
                  preference: true,
                }
              }
            }
          },
          receivedBy: true,
        }
      });
    } catch (error) {
      throw { message: 'Failed to find user by ID', error };
    }
  }

  async findAll() {
    try {
      return await prisma.user.findMany({
        include: {
          preference: true,
          gaveTo: {
            include: {
              receiver: {
                select: {
                  id: true,
                  name: true,
                  email: true,
                }
              }
            }
          },
          receivedBy: true,
        }
      });
    } catch (error) {
      throw { message: 'Failed to find all users', error };
    }
  }

  async update(id: string, data: Prisma.UserUpdateInput) {
    try {
      return await prisma.user.update({
        where: { id },
        data,
      });
    } catch (error) {
      throw { message: 'Failed to update user', error };
    }
  }

  async existsUsers() {
    try {
      const count = await prisma.user.count();
      return count > 0;
    } catch (error) {
      throw { message: 'Failed to check if users exist', error };
    }
  }

  async delete(id: string) {
    try {
      return await prisma.user.delete({
        where: { id },
      });
    } catch (error) {
      throw { message: 'Failed to delete user', error };
    }
  }
}

export const userModel = new UserModel();
