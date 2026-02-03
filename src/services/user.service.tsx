import type { login } from "../interfaces/login.interface";
import { https } from "../util/https.util";

const route = "/users";

export const readUserPatients = async (user: login) => {
  try {
    const response = await https.get(`${route}/patients`, {
      params: { uuid_user: user.uuid_user },
    });

    return response;
  } catch (error) {
    throw error;
  }
};