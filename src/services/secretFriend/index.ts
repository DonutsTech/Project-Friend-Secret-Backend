import { secretFriendModel } from "../../models/secretFriend";
import { userModel } from "../../models/user";
import { drawSecretFriend } from "../../utils";
import { userService } from "../user";

class SecretFriendService {
  async assignSecretFriend(giverId: string, receiverId: string) {
    try {
      const userIdExists = await userService.findById(giverId);
      const friendIdExists = await userService.findById(receiverId);

      if (!userIdExists || !friendIdExists) {
        throw new Error('User or friend not found');
      }

      await secretFriendModel.create({
        giver: {
          connect: {
            id: giverId
          }
        },
        receiver: {
          connect: {
            id: receiverId
          }
        }
      });

      return { message: 'Secret friend assigned successfully' };

    } catch (error) {
      throw new Error('Failed to assign secret friend');
    }
  }

  async sortSecretFriends() {
    try {
      const secretFriends = await userService.ListUser();

      const rolerUser = secretFriends.filter(user => user.role === 'user').map(user => user.id);

      const shuffledUsers: { giverId: string, receiverId: string }[]  =  drawSecretFriend(rolerUser);

      shuffledUsers.forEach(async ({ giverId, receiverId }) => {
        await this.assignSecretFriend(giverId, receiverId);
      });

      return { message: 'Secret friends sorted successfully' };
    } catch (error) {
      throw new Error('Failed to sort secret friends');
    }
  }
}

export const secretFriendService = new SecretFriendService();
