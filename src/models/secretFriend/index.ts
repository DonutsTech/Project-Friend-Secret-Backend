import { prisma } from "../../prisma";
import type { Prisma } from "../../generated/prisma/client";

class SecretFriendModel {
  async create(data: Prisma.SecretFriendCreateInput) {
    try {
      return await prisma.secretFriend.create({
        data,
      });
    } catch (error) {
      throw { message: 'Failed to create secret friend', error };
    }
  }

  async findBy(where: Prisma.SecretFriendWhereUniqueInput) {
    try {
      return await prisma.secretFriend.findUnique({
        where,
      });
    } catch (error) {
      throw { message: 'Failed to find secret friend by ID', error };
    }
  }

  async findAll() {
    try {
      return await prisma.secretFriend.findMany();
    } catch (error) {
      throw { message: 'Failed to find all secret friends', error };
    }
  }

  async update(id: string, data: Prisma.SecretFriendUpdateInput) {
    try {
      return await prisma.secretFriend.update({
        where: { id },
        data,
      });
    } catch (error) {
      throw { message: 'Failed to update secret friend', error };
    }
  }

  async delete(id: string) {
    try {
      return await prisma.secretFriend.delete({
        where: { id },
      });
    } catch (error) {
      throw { message: 'Failed to delete secret friend', error };
    }
  }
}

export const secretFriendModel = new SecretFriendModel();
