import { randomInt } from "node:crypto";
import { userModel } from "../models/user";

function drawSecretFriend(userIds: string[]) {
  const shuffled = [...userIds];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);

    const current = shuffled[i];
    const random = shuffled[j];

    if (current === undefined || random === undefined) {
      throw new Error("Invalid shuffle index");
    }

    shuffled[i] = random;
    shuffled[j] = current;
  }

  if (shuffled.some((id, index) => id === userIds[index])) {
    return drawSecretFriend(userIds);
  }

  return userIds.map((giverId, index) => {
    const receiverId = shuffled[index];

    if (!receiverId) {
      throw new Error("Invalid receiver ID");
    }

    return {
      giverId,
      receiverId
    };
  });
}

async function UserAdmin() {
  try {
    console.log("Checking for admin user...");
    const exists = await userModel.existsUsers();

    if (!exists) {
      console.log("No admin user found, creating one...");
      const adminUser = await userModel.create({
        data: {
          name: "Admin",
          email: "admin@example.com",
          role: "ADMIN",
          password: "Educar*2026"
        }
      });

      console.log("Admin user created:", adminUser);
    } else {
      console.log("Admin user exists");
    }

  } catch (error) {
    console.error("Failed to check for admin user", error);
  }
}

export { drawSecretFriend, UserAdmin };
