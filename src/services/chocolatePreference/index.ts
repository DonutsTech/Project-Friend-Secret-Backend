import { ChocolatePreference } from "../../@types/cocholatePreference";
import { chocolatePreferenceModel } from "../../models/chocolatePreference";

class ChocolatePreferenceService {
  async findBy(userId: string) {
    try {
      const chocolate = await chocolatePreferenceModel.findBy({ userId });
      return chocolate;
    } catch (error) {
      throw error;
    }
  }

  async update(id: string, data: ChocolatePreference) {
    try {
      const chocolate = await chocolatePreferenceModel.update(id, {
        likesChocolate: data.likesChocolate,
        likesNoChocolate: data.likesNoChocolate,
        notes: data.notes
      });
      return chocolate;
    } catch (error) {
      throw error;
    }
  }
}

export const chocolatePreferenceService = new ChocolatePreferenceService();
