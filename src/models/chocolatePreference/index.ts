import { prisma } from "../../prisma";
import type { Prisma } from "../../generated/prisma/client";

class ChocolatePreferenceModel {
  async create(data: Prisma.ChocolatePreferenceCreateInput) {
    try {
      return await prisma.chocolatePreference.create({
        data,
      });
    } catch (error) {
      throw { message: 'Failed to create chocolate preference', error };
    }
  }

  async findBy(where: Prisma.ChocolatePreferenceWhereUniqueInput) {
    try {
      return await prisma.chocolatePreference.findUnique({
        where,
      });
    } catch (error) {
      throw { message: 'Failed to find chocolate preference by ID', error };
    }
  }

  async findAll() {
    try {
      return await prisma.chocolatePreference.findMany();
    } catch (error) {
      throw { message: 'Failed to find all chocolate preferences', error };
    }
  }

  async update(id: string, data: Prisma.ChocolatePreferenceUpdateInput) {
    try {
      return await prisma.chocolatePreference.update({
        where: { id },
        data,
      });
    } catch (error) {
      throw { message: 'Failed to update chocolate preference', error };
    }
  }

  async delete(id: string) {
    try {
      return await prisma.chocolatePreference.delete({
        where: { id },
      });
    } catch (error) {
      throw { message: 'Failed to delete chocolate preference', error };
    }
  }
}

export const chocolatePreferenceModel = new ChocolatePreferenceModel();
